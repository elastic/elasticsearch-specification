#!/usr/bin/env node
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

// Execute one stored Elastic CLI snippet against ELASTICSEARCH_URL.
// Designed for elastic/docs-actions/example-check's `runner` input.

import { spawn } from 'node:child_process'
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

export function splitArgs (input) {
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
    if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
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

export function validateUrl (value) {
  let parsed
  try {
    parsed = new URL(value)
  } catch {
    throw new Error('ELASTICSEARCH_URL must be an http or https URL')
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('ELASTICSEARCH_URL must be an http or https URL')
  }
  return parsed.toString()
}

export async function runSnippetFile (snippetFile, { url = process.env.ELASTICSEARCH_URL, bin = process.env.ELASTIC_BIN || 'elastic' } = {}) {
  if (!snippetFile) throw new Error('snippet file path is required')
  const targetUrl = validateUrl(url ?? '')
  const code = readFileSync(snippetFile, 'utf8')
  const argv = splitArgs(code)
  if (argv[0] !== 'elastic' || argv.length < 2) {
    throw new Error(`not an elastic command: ${code.trim()}`)
  }
  const dir = mkdtempSync(join(tmpdir(), 'elastic-cli-runner-'))
  try {
    const configPath = join(dir, 'elasticrc.yml')
    writeFileSync(configPath, [
      'current_context: ci',
      'contexts:',
      '  ci:',
      '    elasticsearch:',
      `      url: ${JSON.stringify(targetUrl)}`,
      '      auth:',
      '        api_key: ci',
      ''
    ].join('\n'))
    chmodSync(configPath, 0o600)
    const args = argv.slice(1)
    const isJs = bin.endsWith('.js') || bin.endsWith('.mjs')
    const cmd = isJs ? process.execPath : bin
    const cmdArgs = isJs ? [bin, ...args] : args
    return await new Promise((resolve, reject) => {
      const child = spawn(cmd, cmdArgs, {
        env: { ...process.env, ELASTIC_CLI_CONFIG_FILE: configPath },
        stdio: 'inherit'
      })
      child.on('error', reject)
      child.on('close', (status) => resolve(status ?? 1))
    })
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runSnippetFile(process.argv[2]).then((status) => {
    process.exit(status)
  }).catch((err) => {
    console.error(err.message)
    process.exit(1)
  })
}
