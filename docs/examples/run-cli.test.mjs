/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with this
 * work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

import assert from 'node:assert/strict'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { join } from 'node:path'
import { test } from 'node:test'
import { runSnippetFile, splitArgs, validateUrl } from './run-cli.mjs'

const scratch = 'docs/examples/scratch-cli-runner'
mkdirSync(scratch, { recursive: true })
test.after(() => rmSync(scratch, { recursive: true, force: true }))

test('splitArgs handles quotes, escaped apostrophes, and adversarial tokens', () => {
  assert.deepEqual(splitArgs('elastic es xpack usage'), ['elastic', 'es', 'xpack', 'usage'])
  assert.deepEqual(splitArgs("elastic es x --q '../' --r '?#' --e ''"), ['elastic', 'es', 'x', '--q', '../', '--r', '?#', '--e', ''])
  assert.deepEqual(splitArgs("elastic es --text 'Pandora'\\''s Star'"), ['elastic', 'es', '--text', "Pandora's Star"])
  assert.deepEqual(splitArgs(''), [])
  assert.throws(() => splitArgs("elastic es --q 'unclosed"), /unclosed quote/)
})

test('validateUrl accepts http and https only', () => {
  assert.equal(validateUrl('http://127.0.0.1:9200'), 'http://127.0.0.1:9200/')
  assert.equal(validateUrl('https://localhost:9200'), 'https://localhost:9200/')
  for (const bad of ['', 'file:///etc/passwd', 'javascript:alert(1)', 'not-a-url']) {
    assert.throws(() => validateUrl(bad), /http or https/)
  }
})

test('runs an elastic command against ELASTICSEARCH_URL and removes temp config', async () => {
  let received = null
  const server = createServer((req, res) => {
    const parsed = new URL(req.url, 'http://127.0.0.1')
    received = { method: req.method, path: parsed.pathname, args: parsed.searchParams.get('args') }
    res.writeHead(200, { 'content-type': 'application/json' })
    res.end('{}')
  })
  await new Promise((done) => server.listen(0, '127.0.0.1', done))
  const { port } = server.address()
  const baseUrl = `http://127.0.0.1:${port}`
  const seenConfigPath = join(scratch, 'seen-config-path.txt')
  const fakeCli = join(scratch, 'fake-elastic.mjs')
  writeFileSync(fakeCli, [
    'import { readFileSync, writeFileSync } from "node:fs"',
    'const cfgPath = process.env.ELASTIC_CLI_CONFIG_FILE',
    `writeFileSync(${JSON.stringify(seenConfigPath)}, cfgPath)`,
    'const cfg = readFileSync(cfgPath, "utf8")',
    'const match = cfg.match(/url: "([^"]+)"/)',
    'const target = new URL("_cluster/health?args=" + encodeURIComponent(process.argv.slice(2).join(",")), match[1])',
    'await fetch(target)',
    ''
  ].join('\n'))
  const snippetFile = join(scratch, 'snippet.txt')
  writeFileSync(snippetFile, 'elastic es cluster health --level indices\n')
  try {
    const status = await runSnippetFile(snippetFile, { url: baseUrl, bin: fakeCli })
    assert.equal(status, 0)
    assert.deepEqual(received, { method: 'GET', path: '/_cluster/health', args: 'es,cluster,health,--level,indices' })
    const configPath = readFileSync(seenConfigPath, 'utf8')
    assert.ok(configPath.endsWith('elasticrc.yml'))
    assert.equal(existsSync(configPath), false)
  } finally {
    await new Promise((done) => server.close(done))
  }
})

test('rejects non-elastic snippets and missing inputs', async () => {
  const badSnippet = join(scratch, 'bad.txt')
  writeFileSync(badSnippet, 'curl http://example.com\n')
  await assert.rejects(() => runSnippetFile(badSnippet, { url: 'http://127.0.0.1:9200' }), /not an elastic command/)
  await assert.rejects(() => runSnippetFile('', { url: 'http://127.0.0.1:9200' }), /required/)
  await assert.rejects(() => runSnippetFile(badSnippet, { url: '' }), /http or https/)
})
