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
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { assertRepoPath, build, rowsFor } from './build-check-input.mjs'

const scratch = 'docs/examples/scratch'
mkdirSync(scratch, { recursive: true })
test.after(() => rmSync(scratch, { recursive: true, force: true }))

test('rejects a path that leaves the repo', () => {
  for (const value of ['../secret', '/etc/passwd', 'foo/../../x', '', 'a\nb']) {
    assert.throws(() => assertRepoPath(value), /stay in the repo/)
  }
})

test('reads method, path, query, and body from Dev Console YAML', async () => {
  const health = await rowsFor(
    'specification/cluster/health/examples/request/ClusterHealthRequestExample1.yaml',
    [{ language: 'curl', code: 'curl "$CAPTURE_URL/_cluster/health"' }]
  )
  assert.deepEqual(health[0].expected, {
    method: 'GET',
    path: '/_cluster/health',
    query: {},
    body: {}
  })
  assert.equal(health[0].endpoint, 'cluster.health')

  const stats = await rowsFor(
    'specification/cluster/stats/examples/request/ClusterStatsExample1.yaml',
    [{ language: 'curl', code: 'curl "$CAPTURE_URL/_cluster/stats"' }]
  )
  assert.equal(stats[0].expected.query.human, 'true')
  assert.equal(stats[0].expected.query.filter_path, 'indices.mappings.total_deduplicated_mapping_size*')
  assert.equal(stats[0].expected.path, '/_cluster/stats')

  const search = await rowsFor(
    'specification/_global/search/examples/request/SearchRequestExample2.yaml',
    [{ language: 'curl', code: 'curl -X POST "$CAPTURE_URL/_search"' }, { language: 'Python', code: 'client.search()' }]
  )
  assert.equal(search[0].expected.method, 'POST')
  assert.equal(search[0].expected.path, '/_search')
  assert.equal(search[0].expected.body.query.match.title, 'elasticsearch')
  assert.deepEqual(search.map((row) => row.language), ['curl', 'Python'])
})

test('build filters one language and skips a bad path', async () => {
  const examplesPath = join(scratch, 'examples.json')
  const outPath = join(scratch, 'out.json')
  writeFileSync(examplesPath, JSON.stringify({
    'specification/cluster/health/examples/request/ClusterHealthRequestExample1.yaml': [
      { language: 'curl', code: 'curl "$CAPTURE_URL/_cluster/health"' },
      { language: 'Python', code: 'client.cluster.health()' }
    ],
    '../outside.yaml': [{ language: 'curl', code: 'nope' }],
    'specification/missing.yaml': [{ language: 'curl', code: 'nope' }]
  }))
  const result = await build({ examplesPath, outPath, language: 'curl' })
  assert.equal(result.rows, 1)
  assert.equal(result.errors.length, 2)
  const rows = JSON.parse(readFileSync(outPath, 'utf8'))
  assert.equal(rows[0].language, 'curl')
  assert.equal(rows[0].endpoint, 'cluster.health')
})
