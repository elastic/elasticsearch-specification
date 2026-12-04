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

// Build the JSON array example-check reads. One row is the stored snippet
// plus the HTTP request parseRequest reads from the Dev Console YAML.
// This does not run the snippet.

import { createRequire } from 'node:module'
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { parse as parseYaml } from 'yaml'

const require = createRequire(import.meta.url)
const { parseRequest } = require('@elastic/request-converter/dist/parse.js')

export function assertRepoPath (value) {
  if (typeof value !== 'string' || value === '' || value.startsWith('/') || value.includes('\\') || /[\0\r\n]/.test(value) || value.split('/').includes('..')) {
    throw new Error('path must stay in the repo')
  }
}

export function consoleText (data) {
  if (data == null || typeof data.method_request !== 'string' || data.method_request.trim() === '') {
    throw new Error('missing method_request')
  }
  let request = data.method_request
  if (data.value) {
    request += '\n' + (typeof data.value === 'string' ? data.value : JSON.stringify(data.value))
  }
  return request
}

export async function expectedFor (source) {
  const parsed = await parseRequest(source, { ignoreErrors: true })
  return {
    endpoint: parsed.api ?? '',
    expected: {
      method: parsed.method,
      path: parsed.path,
      query: parsed.query ?? {},
      body: parsed.body ?? {}
    }
  }
}

export async function rowsFor (yamlPath, entries) {
  assertRepoPath(yamlPath)
  const data = parseYaml(readFileSync(yamlPath, 'utf8'))
  const { endpoint, expected } = await expectedFor(consoleText(data))
  const rows = []
  for (const entry of entries) {
    if (entry == null || typeof entry.language !== 'string' || typeof entry.code !== 'string') continue
    rows.push({
      example: yamlPath,
      endpoint,
      language: entry.language,
      code: entry.code,
      expected
    })
  }
  return rows
}

export async function build ({ examplesPath, outPath, language }) {
  assertRepoPath(examplesPath)
  assertRepoPath(outPath)
  const examples = JSON.parse(readFileSync(examplesPath, 'utf8'))
  if (examples == null || typeof examples !== 'object' || Array.isArray(examples)) {
    throw new Error('examples file must be an object')
  }
  const rows = []
  const errors = []
  for (const [yamlPath, entries] of Object.entries(examples)) {
    if (!Array.isArray(entries)) {
      errors.push(`${yamlPath}: entries must be an array`)
      continue
    }
    const selected = language == null ? entries : entries.filter((entry) => entry?.language === language)
    if (selected.length === 0) continue
    try {
      rows.push(...await rowsFor(yamlPath, selected))
    } catch (err) {
      errors.push(`${yamlPath}: ${err.message}`)
    }
  }
  writeFileSync(outPath, JSON.stringify(rows, null, 2) + '\n')
  return { rows: rows.length, errors }
}

function arg (name) {
  const index = process.argv.indexOf(name)
  return index === -1 ? undefined : process.argv[index + 1]
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const examplesPath = arg('--examples') ?? 'docs/examples/languageExamples.json'
  const outPath = arg('--out') ?? 'docs/examples/check-input.json'
  build({ examplesPath, outPath, language: arg('--language') }).then(({ rows, errors }) => {
    for (const line of errors) console.error(line)
    console.log(`${rows} rows, ${errors.length} errors`)
  }).catch((err) => {
    console.error(err.message)
    process.exit(1)
  })
}
