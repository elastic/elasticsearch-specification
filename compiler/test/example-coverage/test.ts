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
import { analyze, cells, toJson, Coverage, LANGUAGES } from '../../src/dump/example-coverage'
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
      body: { kind: 'properties', properties: [] },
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
  t.deepEqual(cells(c as never), { Python: 1, JavaScript: 0, Ruby: 0, PHP: 0, Java: 0, Go: 0, 'C#': 0, curl: 1, CLI: 0, Request: 1, Response: 1 })
})

test('coverage.json has the public endpoints, their cells and totals', t => {
  const c = coverage([['cat.help', 'public', [], 0], ['cat.count', 'public', [['C1', LANGUAGES.filter(l => l !== 'C#')]], 1], ['search', 'public', [['S1', LANGUAGES]], 1], ['hidden', 'private', [], 0]])
  const json = toJson(c) as any
  t.like(json, { version: 1, columns: [...LANGUAGES, 'Request', 'Response'], found: 21, required: 33 })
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
    cells: { Python: 1, JavaScript: 1, Ruby: 1, PHP: 1, curl: 1, CLI: 1, 'C#': 0, Java: 1, Go: 1, Request: 1, Response: 1 }
  })
})

test('a language whose client does not ship the endpoint is not applicable', t => {
  const unsupported = { csharp: ['cat.help'] }
  const c = coverage([['cat.help', 'public', [['H1', LANGUAGES.filter(l => l !== 'C#')]], 1]], unsupported)
  t.like(toJson(c), { found: 10, required: 10 })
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
      { kind: 'response', name: ref('Response'), specLocation: 'a/Response.ts#L1-L2', body: { kind: 'properties', properties: [] }, ...response }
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

test('the Request column counts a request example, with or without alternatives', t => {
  t.is(cells(coverage([['a', 'public', [['A1', []]], 0]]).get('a') as never).Request, 1)
  t.is(cells(coverage([['a', 'public', [], 0]]).get('a') as never).Request, 0)
})

test('a response without a body has no Response cell', t => {
  const c = single({}, {}, { body: { kind: 'no_body' } })
  t.false('Response' in cells(c.get('a') as never))
  t.is((toJson(c) as any).endpoints.a.cells.Response, null)
})
