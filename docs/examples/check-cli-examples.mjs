import { spawn } from 'node:child_process'
import { chmodSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const EXAMPLES = process.env.CLI_EXAMPLES_JSON
  ?? fileURLToPath(new URL('./languageExamples.json', import.meta.url))

// Whitespace splits. Quotes keep one argument, including ../ and ?#.
function splitArgs (input) {
  const args = []
  let cur = ''
  let quote = ''
  let started = false
  for (let i = 0; i < input.length; i++) {
    const ch = input[i]
    if (quote !== '') {
      if (quote === '"' && ch === '\\' && i + 1 < input.length) {
        cur += input[++i]
        started = true
        continue
      }
      if (ch === quote) quote = ''
      else cur += ch
      started = true
      continue
    }
    // Bash writes an apostrophe inside single quotes as '\'' .
    if (ch === '\\' && i + 1 < input.length) {
      cur += input[++i]
      started = true
      continue
    }
    if (ch === "'" || ch === '"') {
      quote = ch
      started = true
      continue
    }
    if (ch === ' ' || ch === '\t' || ch === '\n') {
      if (started) {
        args.push(cur)
        cur = ''
        started = false
      }
      continue
    }
    cur += ch
    started = true
  }
  if (quote !== '') throw new Error('unclosed quote')
  if (started) args.push(cur)
  return args
}

function selfCheck () {
  const cases = [
    ['elastic es xpack usage', ['elastic', 'es', 'xpack', 'usage']],
    ["elastic es cat indices --index 'my-index-*'", ['elastic', 'es', 'cat', 'indices', '--index', 'my-index-*']],
    ["elastic es cluster put-settings --persistent '{\"a\":\"b\"}'", ['elastic', 'es', 'cluster', 'put-settings', '--persistent', '{"a":"b"}']],
    ["elastic es x --q '../'", ['elastic', 'es', 'x', '--q', '../']],
    ["elastic es x --q '?#'", ['elastic', 'es', 'x', '--q', '?#']],
    ['', []],
    ["elastic es x --q ''", ['elastic', 'es', 'x', '--q', '']],
    ["elastic es --text-files 'Pandora'\\''s Star'", ['elastic', 'es', '--text-files', "Pandora's Star"]],
  ]
  for (const [input, expected] of cases) {
    const got = splitArgs(input)
    if (JSON.stringify(got) !== JSON.stringify(expected)) {
      throw new Error(`splitArgs(${JSON.stringify(input)}) => ${JSON.stringify(got)}`)
    }
  }
  let threw = false
  try { splitArgs("elastic es --q 'open") } catch { threw = true }
  if (!threw) throw new Error('unclosed quote was accepted')
}

function ensureConfig () {
  if (process.env.ELASTIC_CLI_CONFIG_FILE) return
  const path = join(mkdtempSync(join(tmpdir(), 'elastic-examples-')), 'elasticrc.yml')
  writeFileSync(path, [
    'current_context: ci',
    'contexts:',
    '  ci:',
    '    elasticsearch:',
    '      url: http://127.0.0.1:9200',
    '      auth:',
    '        api_key: ci',
    '',
  ].join('\n'))
  chmodSync(path, 0o600)
  process.env.ELASTIC_CLI_CONFIG_FILE = path
}

function runOne (args) {
  const bin = process.env.ELASTIC_BIN || 'elastic'
  const js = bin.endsWith('.js')
  const child = spawn(js ? process.execPath : bin, js ? [bin, ...args] : args, { env: process.env })
  let stderr = ''
  let stdout = ''
  child.stdout.on('data', (buf) => { stdout += buf })
  child.stderr.on('data', (buf) => { stderr += buf })
  return new Promise((resolve) => {
    child.on('close', (code) => resolve({ code, stdout, stderr }))
  })
}

function loadCliSamples () {
  const json = JSON.parse(readFileSync(EXAMPLES, 'utf8'))
  const samples = []
  for (const [path, entries] of Object.entries(json)) {
    if (!Array.isArray(entries)) continue
    for (const entry of entries) {
      if (entry?.language !== 'CLI') continue
      const code = typeof entry.code === 'string' ? entry.code : ''
      let argv
      try {
        argv = splitArgs(code)
      } catch (err) {
        samples.push({ path, error: err.message })
        continue
      }
      if (argv[0] !== 'elastic' || argv.length < 2) {
        samples.push({ path, error: `not an elastic command: ${code}` })
        continue
      }
      samples.push({ path, args: [...argv.slice(1), '--dry-run'] })
    }
  }
  return samples
}

async function main () {
  if (process.argv.includes('--self-check')) {
    selfCheck()
    return
  }
  ensureConfig()
  const samples = loadCliSamples()
  if (samples.length === 0) {
    console.log(`${EXAMPLES} has no CLI samples`)
    return
  }
  const failed = []
  let next = 0
  async function worker () {
    for (;;) {
      const i = next++
      if (i >= samples.length) return
      const sample = samples[i]
      if (sample.error != null) {
        failed.push(`${sample.path}: ${sample.error}`)
        continue
      }
      const result = await runOne(sample.args)
      const text = result.stdout + result.stderr
      if (result.code === 0 && text.includes('dry run: inputs valid')) continue
      const detail = text.trim().split('\n')
        .filter((line) => line.trim() !== '' && !line.startsWith('Warning: config file'))
        .slice(0, 2)
        .join(' ')
      failed.push(`${sample.path}: ${detail || `exit ${result.code}`}`)
    }
  }
  await Promise.all(Array.from({ length: 4 }, () => worker()))
  if (failed.length > 0) {
    for (const line of failed) console.error(line)
    console.error(`${failed.length}/${samples.length} CLI examples failed`)
    // Report only until those examples are fixed. Set CLI_EXAMPLES_FAIL_ON_ERROR=true to fail the job.
    if (process.env.CLI_EXAMPLES_FAIL_ON_ERROR === 'true') process.exit(1)
    return
  }
  console.log(`${samples.length} CLI examples dry-ran`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
