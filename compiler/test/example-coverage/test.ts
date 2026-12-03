/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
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

import test from 'ava'
import { analyze, cells, fullReport, toJson, Coverage, LANGUAGES } from '../../src/dump/example-coverage'
import * as model from '../../src/model/metamodel'

// [endpoint name, visibility, request examples as [name, languages], response example count]
type Entry = [string, 'public' | 'private', Array<[string, string[]]>, number]

function coverage (entries: Entry[], unsupported = {}): Coverage {
  const types: unknown[] = []
  const endpoints: unknown[] = []
  for (const [name, visibility, examples, responses] of entries) {
    const ref = (kind: string): model.TypeName => ({ namespace: name, name: kind })
    types.push({
      kind: 'request',
      name: ref('Request'),
      specLocation: `${name}/Request.ts#L5-L9`,
      examples: Object.fromEntries(examples.map(([ex, langs]) => [ex, { alternatives: langs.map(language => ({ language })) }]))
    })
    types.push({
      kind: 'response',
      name: ref('Response'),
      specLocation: `${name}/Response.ts#L1-L2`,
      examples: Object.fromEntries(Array.from({ length: responses }, (_, i) => [`R${i}`, {}]))
    })
    endpoints.push({
      name,
      availability: { stack: visibility === 'public' ? {} : { visibility } },
      request: ref('Request'),
      response: ref('Response')
    })
  }
  return analyze({ types, endpoints } as unknown as model.Model, unsupported)
}

test('a language counts once any request example has it', t => {
  const c = coverage([['a', 'public', [['A1', ['curl']], ['A2', ['Python']]], 1]]).get('a')
  t.deepEqual(cells(c as never), { Python: 1, JavaScript: 0, Ruby: 0, PHP: 0, Java: 0, 'C#': 0, curl: 1, CLI: 0, Response: 1 })
})

test('the full report has a section per namespace with totals and gaps', t => {
  const c = coverage([['cat.help', 'public', [], 0], ['cat.count', 'public', [['C1', LANGUAGES.filter(l => l !== 'C#')]], 1], ['search', 'public', [['S1', LANGUAGES]], 1], ['hidden', 'private', [], 0]])
  const report = fullReport(c)
  t.true(report.includes('**Total: 17/27 (63.0%)**'))
  t.true(report.includes('| `cat.help` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/9 |'))
  t.true(report.includes('## _global'))
  t.true(report.includes('Section total: 8/18'))
  t.true(report.includes('- No request example: `cat.help`\n- Missing languages: `cat.count` (C#)\n- No response example: `cat.help`'))
  t.false(report.includes('hidden'))
  const json = toJson(c) as any
  t.like(json, { version: 1, columns: [...LANGUAGES, 'Response'], found: 17, required: 27 })
  t.deepEqual(Object.keys(json.endpoints), ['cat.count', 'cat.help', 'search'])
  t.deepEqual(json.endpoints['cat.count'], {
    namespace: 'cat',
    public: true,
    requestLocation: 'specification/cat.count/Request.ts#L5-L9',
    responseLocation: 'specification/cat.count/Response.ts#L1-L2',
    requestExamples: { C1: LANGUAGES.filter(l => l !== 'C#') },
    okResponseExamples: 1,
    notInClient: [],
    location: 'specification/cat.count/Request.ts#L5-L9',
    cells: { Python: 1, JavaScript: 1, Ruby: 1, PHP: 1, curl: 1, CLI: 1, 'C#': 0, Java: 1, Response: 1 }
  })
})

test('a language whose client does not ship the endpoint is not applicable', t => {
  const unsupported = { csharp: ['cat.help'] }
  const c = coverage([['cat.help', 'public', [['H1', LANGUAGES.filter(l => l !== 'C#')]], 1]], unsupported)
  const report = fullReport(c)
  t.true(report.includes('| `cat.help` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 8/8 |'))
  t.true(report.includes('**Total: 8/8 (100.0%)**'))
  t.true(report.includes('- Unsupported by the client, not counted: `cat.help` (C#)'))
  t.false(report.includes('Missing languages'))
  t.is((toJson(c) as any).endpoints['cat.help'].cells['C#'], null)
})

test('each slug maps to its language column', t => {
  const c = coverage([['a', 'public', [['A1', ['curl']]], 1]], { java: ['a'], csharp: ['a'] }).get('a')
  t.deepEqual(c?.notInClient, ['Java', 'C#'])
  t.false('Java' in cells(c as never))
})

// One public endpoint `a`, with the given parts of its endpoint, request and response.
function single (endpoint: object, request: object, response: object): Coverage {
  const ref = (kind: string): model.TypeName => ({ namespace: 'a', name: kind })
  return analyze({
    types: [
      { kind: 'request', name: ref('Request'), specLocation: 'a/Request.ts#L1-L2', ...request },
      { kind: 'response', name: ref('Response'), specLocation: 'a/Response.ts#L1-L2', ...response }
    ],
    endpoints: [{ name: 'a', availability: { stack: {} }, request: ref('Request'), response: ref('Response'), ...endpoint }]
  } as unknown as model.Model)
}

test('an empty availability is not public, a missing one is', t => {
  t.false(single({ availability: {} }, {}, {}).get('a')?.public)
  t.true(single({ availability: undefined }, {}, {}).get('a')?.public)
})

test('examples only shown in private flavors do not count', t => {
  const c = single(
    { availability: { stack: { visibility: 'private' }, serverless: {} } },
    { examples: { OnlyStack: { availability: { stack: {} } }, Everywhere: {} } },
    {}
  )
  t.deepEqual([...(c.get('a')?.requestExamples.keys() ?? [])], ['Everywhere'])
})
