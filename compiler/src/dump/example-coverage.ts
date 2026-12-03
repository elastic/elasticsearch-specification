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

// Reports the example coverage of the public endpoints in a compiled schema.
//
// Usage: npm run example-coverage --prefix compiler -- [--schema <schema.json>] [--unsupported <json>] [--output <dir>]
//
// --unsupported (default docs/examples/unsupportedEndpoints.json) lists the
// endpoints each client doesn't ship; their cells are unsupported and not counted.
// Writes report.md and coverage.json to --output (default: output/example-coverage).
// The pull request check compares two coverage.json files with elastic/docs-actions' openapi/example-coverage action.

import { readFileSync } from 'fs'
import { readFile, writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { argv } from 'zx'
import * as model from '../model/metamodel'

const COVERAGE_VERSION = 1

// Language slug -> name, shared with docs/examples/generate-language-examples.js.
const SLUGS: Record<string, string> = JSON.parse(readFileSync(join(__dirname, '..', '..', '..', 'docs', 'examples', 'languages.json'), 'utf8'))
export const LANGUAGES = Object.values(SLUGS)
// Each public endpoint needs one example per language, and a 200-response example.
export const COLUMNS = [...LANGUAGES, 'Response']

// Language slug -> endpoints that client doesn't ship (docs/examples/unsupportedEndpoints.json).
export type Unsupported = Record<string, string[]>

export interface EndpointCoverage {
  namespace: string
  public: boolean
  // file#Lline, relative to the repository root
  requestLocation?: string
  responseLocation?: string
  // example name -> languages of its alternatives
  requestExamples: Map<string, string[]>
  // examples of the 200 response
  okResponseExamples: number
  // languages whose client doesn't ship the endpoint: not applicable
  notInClient: string[]
}

// endpoint name -> coverage
export type Coverage = Map<string, EndpointCoverage>

// The flavors in which something shows up in the public docs. A missing
// availability means unrestricted; an empty one means no flavor, as in
// filter-by-availability.
function publicFlavors (availability?: model.Availabilities): string[] {
  if (availability == null) return ['stack', 'serverless']
  return Object.entries(availability)
    .filter(([, a]) => a.visibility == null || a.visibility === model.Visibility.public)
    .map(([flavor]) => flavor)
}

export function analyze (schema: model.Model, unsupported: Unsupported = {}): Coverage {
  const notInClient = (endpoint: string): string[] =>
    Object.entries(unsupported).filter(([, apis]) => apis.includes(endpoint)).map(([slug]) => SLUGS[slug] ?? slug)
  const types = new Map(schema.types.map(t => [`${t.name.namespace}:${t.name.name}`, t]))
  const typeOf = (ref: model.TypeName | null): model.Request | model.Response | undefined =>
    ref == null ? undefined : types.get(`${ref.namespace}:${ref.name}`) as model.Request | model.Response | undefined
  const coverage: Coverage = new Map()
  for (const endpoint of schema.endpoints) {
    const request = typeOf(endpoint.request)
    const response = typeOf(endpoint.response) as model.Response | undefined
    const flavors = publicFlavors(endpoint.availability)
    // Only examples shown in at least one of the endpoint's public flavors count.
    const shown = (examples?: Record<string, model.Example>): Array<[string, model.Example]> =>
      Object.entries(examples ?? {}).filter(([, ex]) => ex.availability == null || Object.keys(ex.availability).some(f => flavors.includes(f)))
    const location = (type?: model.Request | model.Response): string | undefined => type == null ? undefined : `specification/${type.specLocation}`
    coverage.set(endpoint.name, {
      namespace: endpoint.name.includes('.') ? endpoint.name.split('.')[0] : '_global',
      public: flavors.length > 0,
      requestLocation: location(request),
      responseLocation: location(response),
      requestExamples: new Map(shown(request?.examples).map(([name, ex]) => [name, (ex.alternatives ?? []).map(a => a.language)])),
      okResponseExamples: shown(response?.examples).length,
      notInClient: notInClient(endpoint.name)
    })
  }
  return coverage
}

// 1 when the endpoint has the example for a column, 0 when it doesn't.
// Not-applicable columns are left out, unless a sample exists anyway.
export function cells (e: EndpointCoverage): Record<string, number> {
  const examples = [...e.requestExamples.values()]
  const out: Record<string, number> = {}
  for (const l of LANGUAGES) {
    const has = examples.some(langs => langs.includes(l))
    if (has || !e.notInClient.includes(l)) out[l] = has ? 1 : 0
  }
  out.Response = e.okResponseExamples > 0 ? 1 : 0
  return out
}

const sum = (c: Record<string, number>): number => Object.values(c).reduce((a, b) => a + b, 0)
const required = (c: Record<string, number>): number => Object.keys(c).length
const cell = (c: Record<string, number>, col: string): string => col in c ? `${c[col]}/1` : 'unsupported'
const foundOf = (endpoints: Array<[string, EndpointCoverage]>): number => endpoints.reduce((n, [, e]) => n + sum(cells(e)), 0)
const requiredOf = (endpoints: Array<[string, EndpointCoverage]>): number => endpoints.reduce((n, [, e]) => n + required(cells(e)), 0)
const pct = (n: number, d: number): string => d === 0 ? 'n/a' : `${n}/${d} (${(100 * n / d).toFixed(1)}%)`
const publicEndpoints = (c: Coverage): Array<[string, EndpointCoverage]> =>
  [...c].filter(([, e]) => e.public).sort(([a], [b]) => a.localeCompare(b))

// Gaps grouped by reason, each listing the affected endpoints.
function gaps (endpoints: Array<[string, EndpointCoverage]>): Map<string, string[]> {
  const out = new Map<string, string[]>([['No request example', []], ['Missing languages', []], ['No response example', []], ['Unsupported by the client, not counted', []]])
  for (const [name, e] of endpoints) {
    const c = cells(e)
    const missing = LANGUAGES.filter(l => c[l] === 0)
    if (e.requestExamples.size === 0) out.get('No request example')?.push(`\`${name}\``)
    else if (missing.length > 0) out.get('Missing languages')?.push(`\`${name}\` (${missing.join(', ')})`)
    if (c.Response === 0) out.get('No response example')?.push(`\`${name}\``)
    const notApplicable = LANGUAGES.filter(l => !(l in c))
    if (notApplicable.length > 0) out.get('Unsupported by the client, not counted')?.push(`\`${name}\` (${notApplicable.join(', ')})`)
  }
  return out
}

const header = ['| Endpoint | ' + COLUMNS.join(' | ') + ' | Total |', '| --- |' + ' --- |'.repeat(COLUMNS.length + 1)]

// The full report: one section per namespace, one row per public endpoint.
export function fullReport (coverage: Coverage): string {
  const byNamespace = new Map<string, Array<[string, EndpointCoverage]>>()
  for (const entry of publicEndpoints(coverage)) {
    byNamespace.set(entry[1].namespace, [...(byNamespace.get(entry[1].namespace) ?? []), entry])
  }
  const namespaces = [...byNamespace.keys()].sort()
  const all = publicEndpoints(coverage)
  const lines = [
    '# Example coverage',
    '',
    'Public endpoints only. Each cell is found/required: a request example with an alternative in that language, or a 200-response example. A cell is unsupported when the client doesn\'t ship the endpoint, and isn\'t counted. Generated by `make example-coverage`.',
    '',
    `**Total: ${pct(foundOf(all), requiredOf(all))}**`,
    '',
    '| Namespace | Endpoints | Covered |',
    '| --- | --- | --- |',
    ...namespaces.map(ns => {
      const endpoints = byNamespace.get(ns) ?? []
      return `| [${ns}](#${ns.replace(/[^\w-]/g, '')}) | ${endpoints.length} | ${pct(foundOf(endpoints), requiredOf(endpoints))} |`
    })
  ]
  for (const ns of namespaces) {
    const endpoints = byNamespace.get(ns) ?? []
    lines.push('', `## ${ns}`, '', ...header)
    for (const [name, e] of endpoints) {
      const c = cells(e)
      lines.push(`| \`${name}\` | ${COLUMNS.map(col => cell(c, col)).join(' | ')} | ${sum(c)}/${required(c)} |`)
    }
    lines.push('', `Section total: ${foundOf(endpoints)}/${requiredOf(endpoints)}`)
    const sectionGaps = [...gaps(endpoints)].filter(([, list]) => list.length > 0)
    if (sectionGaps.length > 0) {
      lines.push('', `Gaps in ${ns}:`, '', ...sectionGaps.map(([reason, list]) => `- ${reason}: ${list.join(', ')}`))
    }
  }
  return lines.join('\n') + '\n'
}

// The public endpoints' coverage, for tooling such as docs-actions' example coverage action.
// A cell is null when the column doesn't apply.
export function toJson (coverage: Coverage): object {
  const endpoints = publicEndpoints(coverage)
  return {
    version: COVERAGE_VERSION,
    columns: COLUMNS,
    found: foundOf(endpoints),
    required: requiredOf(endpoints),
    endpoints: Object.fromEntries(endpoints.map(([name, e]) => {
      const c = cells(e)
      return [name, {
        ...e,
        // Where a gap is fixed: the request, since that's where examples and their alternatives go.
        location: e.requestLocation,
        cells: Object.fromEntries(COLUMNS.map(col => [col, c[col] ?? null])),
        requestExamples: Object.fromEntries(e.requestExamples)
      }]
    }))
  }
}

// A missing unsupported-endpoints file (for example on an older base branch) means none.
async function load (schemaPath: string, unsupportedPath: string): Promise<Coverage> {
  const schema = JSON.parse(await readFile(schemaPath, 'utf8'))
  return analyze(schema, await readFile(unsupportedPath, 'utf8').then(JSON.parse, () => ({})))
}

async function run (): Promise<void> {
  const root = join(__dirname, '..', '..', '..')
  const pr = await load(argv.schema ?? join(root, 'output', 'schema', 'schema.json'), argv.unsupported ?? join(root, 'docs', 'examples', 'unsupportedEndpoints.json'))
  const outputDir: string = argv.output ?? join(root, 'output', 'example-coverage')
  await mkdir(outputDir, { recursive: true })
  await writeFile(join(outputDir, 'report.md'), fullReport(pr))
  await writeFile(join(outputDir, 'coverage.json'), JSON.stringify(toJson(pr), null, 2) + '\n')
}

if (require.main === module) {
  run().catch(reason => {
    console.error(reason)
    process.exit(1)
  })
}
