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
//          [--baseline <schema.json> [--baseline-unsupported <json>] [--report <comparison.md>]]
//
// --unsupported (default docs/examples/unsupportedEndpoints.json) lists the
// endpoints each client doesn't ship; their cells are unsupported and not counted.
// Writes report.md and coverage.json to --output (default: output/example-coverage).
// Only analyze() knows schema.json; everything else works on the coverage that
// coverage.json holds, so another spec only needs to write that file.
// With --baseline (a schema.json or a coverage.json) it also compares the schema with its base: it writes the
// comparison to --report (or stdout) and, inside GitHub Actions, prints
// annotations, writes the job summary and sets a `has_changes` step output.

import { readFileSync } from 'fs'
import { readFile, writeFile, appendFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { argv } from 'zx'
import * as model from '../model/metamodel'

export const MARKER = '<!-- example-coverage-report -->'
const MAX_LISTED = 100 // keeps the PR comment under GitHub's size limit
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
  // examples of any response, including other status codes
  responseExamples: number
  // languages whose client doesn't ship the endpoint: not applicable
  notInClient: string[]
}

// endpoint name -> coverage
export type Coverage = Map<string, EndpointCoverage>

export interface Finding {
  level: 'warning' | 'notice'
  location?: string
  message: string
}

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
    const okResponseExamples = shown(response?.examples).length
    const location = (type?: model.Request | model.Response): string | undefined => type == null ? undefined : `specification/${type.specLocation}`
    coverage.set(endpoint.name, {
      namespace: endpoint.name.includes('.') ? endpoint.name.split('.')[0] : '_global',
      public: flavors.length > 0,
      requestLocation: location(request),
      responseLocation: location(response),
      requestExamples: new Map(shown(request?.examples).map(([name, ex]) => [name, (ex.alternatives ?? []).map(a => a.language)])),
      okResponseExamples,
      // Examples for other status codes live on the exceptions.
      responseExamples: (response?.exceptions ?? []).reduce((n, e) => n + shown(e.examples).length, okResponseExamples),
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

// Coverage problems in `pr` that `base` didn't already have.
export function findings (pr: Coverage, base: Coverage): Finding[] {
  const out: Finding[] = []
  for (const [name, e] of publicEndpoints(pr)) {
    const before = base.get(name)
    const knownGap = before?.public === true
    if (e.requestExamples.size === 0 && !(knownGap && before.requestExamples.size === 0)) {
      out.push({ level: 'warning', location: e.requestLocation, message: `\`${name}\` has no request examples` })
    }
    if (e.responseExamples === 0 && !(knownGap && before.responseExamples === 0)) {
      out.push({ level: 'notice', location: e.responseLocation, message: `\`${name}\` has no response examples` })
    }
    const reported = new Set<string>()
    for (const [example, langs] of e.requestExamples) {
      // New and renamed examples have no alternatives until the generate-language-examples workflow runs again.
      const lost = (before?.requestExamples.get(example) ?? []).filter(l => !langs.includes(l) && !e.notInClient.includes(l))
      lost.forEach(l => reported.add(l))
      if (lost.length > 0) {
        out.push({ level: 'warning', location: e.requestLocation, message: `\`${example}\` (\`${name}\`) lost its ${lost.join(', ')} examples` })
      }
    }
    // A deleted example can take an endpoint's only sample in a language with it. Skipped when the
    // PR adds or renames an example, since that one has no alternatives yet.
    const onlyExistingExamples = [...e.requestExamples.keys()].every(ex => before?.requestExamples.has(ex) === true)
    if (knownGap && e.requestExamples.size > 0 && onlyExistingExamples) {
      const [was, now] = [cells(before), cells(e)]
      const lost = LANGUAGES.filter(l => was[l] === 1 && now[l] === 0 && !reported.has(l))
      if (lost.length > 0) {
        out.push({ level: 'warning', location: e.requestLocation, message: `\`${name}\` lost its ${lost.join(', ')} examples` })
      }
    }
  }
  return out
}

// Endpoints public in `base` that `pr` removes or makes private in every flavor.
export function removedEndpoints (pr: Coverage, base: Coverage): string[] {
  return publicEndpoints(base).filter(([name]) => pr.get(name)?.public !== true).map(([name]) => name)
}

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

// The public endpoints' coverage, for tooling and as a baseline: fromJson() reads it back.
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
        cells: Object.fromEntries(COLUMNS.map(col => [col, c[col] ?? null])),
        requestExamples: Object.fromEntries(e.requestExamples)
      }]
    }))
  }
}

export function fromJson (json: any): Coverage {
  if (json.version !== COVERAGE_VERSION) throw new Error(`Unsupported coverage.json version: ${String(json.version)}`)
  return new Map(Object.entries(json.endpoints).map(([name, { cells: _, ...e }]: [string, any]) =>
    [name, { ...e, requestExamples: new Map(Object.entries(e.requestExamples)) }]))
}

// Public endpoints in `pr` that are new, gain or lose their request examples, or whose cells differ from `base`.
export function changedEndpoints (pr: Coverage, base: Coverage): string[] {
  return publicEndpoints(pr)
    .filter(([name, e]) => {
      const before = base.get(name)
      return before?.public !== true ||
        (before.requestExamples.size > 0) !== (e.requestExamples.size > 0) ||
        COLUMNS.some(col => cells(before)[col] !== cells(e)[col])
    })
    .map(([name]) => name)
}

// Whether `pr` changes anything the comparison reports.
export function hasChanges (pr: Coverage, base: Coverage, found: Finding[]): boolean {
  return found.length > 0 || changedEndpoints(pr, base).length > 0 || removedEndpoints(pr, base).length > 0
}

// The pull request comment: totals, the endpoints whose cells changed, and the findings.
export function comparison (pr: Coverage, base: Coverage, found: Finding[], limit: number): string {
  const totals = (c: Coverage): string[] => {
    const endpoints = publicEndpoints(c)
    return [
      pct(foundOf(endpoints), requiredOf(endpoints)),
      pct(endpoints.filter(([, e]) => e.requestExamples.size > 0).length, endpoints.length),
      pct(endpoints.filter(([, e]) => e.okResponseExamples > 0).length, endpoints.length),
      String(endpoints.length * COLUMNS.length - requiredOf(endpoints))
    ]
  }
  const [prTotals, baseTotals] = [totals(pr), totals(base)]
  const labels = ['Cells covered', 'With a request example', 'With a 200-response example', 'Cells unsupported by the client']
  const lines = [
    MARKER,
    '## Example coverage',
    '',
    '| Public endpoints | Base | This PR |',
    '| --- | --- | --- |',
    ...labels.map((label, i) => `| ${label} | ${baseTotals[i]} | ${prTotals[i]} |`),
    '',
    'Each cell is found/required. A cell is unsupported when the client doesn\'t ship the endpoint (`docs/examples/unsupportedEndpoints.json`), so it doesn\'t count as a gap.',
    ''
  ]
  const changed = changedEndpoints(pr, base)
  const removed = removedEndpoints(pr, base)
  if (!hasChanges(pr, base, found)) {
    lines.push('No example coverage changes.')
  }
  if (changed.length > 0) {
    lines.push('<details>', `<summary><strong>${changed.length} changed endpoint${changed.length === 1 ? '' : 's'}</strong></summary>`, '', ...header)
    for (const name of changed.slice(0, limit)) {
      const e = pr.get(name) as EndpointCoverage
      const now = cells(e)
      const was = base.get(name)?.public === true ? base.get(name) as EndpointCoverage : undefined
      const before = was == null ? undefined : cells(was)
      const diff = (col: string): string => before == null || before[col] === now[col] ? cell(now, col) : `${cell(before, col)} → **${cell(now, col)}**`
      const tag = was == null ? ' (new)' : was.requestExamples.size === 0 && e.requestExamples.size > 0 ? ' (first request example)' : ''
      lines.push(`| \`${name}\`${tag} | ${COLUMNS.map(diff).join(' | ')} | ${sum(now)}/${required(now)} |`)
    }
    if (changed.length > limit) lines.push('', `…and ${changed.length - limit} more, see the job summary.`)
    lines.push('', '</details>', '')
  }
  if (removed.length > 0) {
    lines.push(`### ${removed.length} removed or no longer public endpoint${removed.length === 1 ? '' : 's'}`, '')
    lines.push(removed.slice(0, limit).map(name => `\`${name}\``).join(', ') + (removed.length > limit ? `, …and ${removed.length - limit} more` : ''), '')
  }
  if (found.length > 0) {
    lines.push(`### ${found.length} finding${found.length === 1 ? '' : 's'}`, '')
    for (const f of found.slice(0, limit)) {
      lines.push(`- ${f.level === 'warning' ? ':warning:' : ':information_source:'} ${f.message}`)
    }
    if (found.length > limit) lines.push(`- …and ${found.length - limit} more, see the job summary.`)
    lines.push('')
  }
  lines.push('> Language examples are generated by the `generate-language-examples` workflow, which runs on demand, so new or renamed request examples aren\'t expected to have them yet.')
  return lines.join('\n') + '\n'
}

// A GitHub Actions workflow command.
export function annotation ({ level, location, message }: Finding): string {
  const [file, lines] = (location ?? '').split('#L')
  const line = parseInt(lines, 10)
  const props = file !== '' ? ` file=${file},line=${Number.isNaN(line) ? 1 : line},title=Example coverage` : ''
  return `::${level}${props}::${message.replace(/`/g, '').replace(/%/g, '%25')}`
}

// `path` is a schema.json or a coverage.json. A missing unsupported-endpoints file
// (for example on an older base branch) means none.
async function load (path: string, unsupportedPath: string): Promise<Coverage> {
  const json = JSON.parse(await readFile(path, 'utf8'))
  if (json.version != null) return fromJson(json)
  return analyze(json, await readFile(unsupportedPath, 'utf8').then(JSON.parse, () => ({})))
}

async function run (): Promise<void> {
  const root = join(__dirname, '..', '..', '..')
  const pr = await load(argv.schema ?? join(root, 'output', 'schema', 'schema.json'), argv.unsupported ?? join(root, 'docs', 'examples', 'unsupportedEndpoints.json'))
  const outputDir: string = argv.output ?? join(root, 'output', 'example-coverage')
  await mkdir(outputDir, { recursive: true })
  await writeFile(join(outputDir, 'report.md'), fullReport(pr))
  await writeFile(join(outputDir, 'coverage.json'), JSON.stringify(toJson(pr), null, 2) + '\n')
  if (argv.baseline == null) return

  const base = await load(argv.baseline, argv['baseline-unsupported'] ?? '')
  const found = findings(pr, base)
  if (process.env.GITHUB_ACTIONS === 'true') found.forEach(f => console.log(annotation(f)))
  if (argv.report != null) {
    await writeFile(argv.report, comparison(pr, base, found, MAX_LISTED))
  } else {
    process.stdout.write(comparison(pr, base, found, Infinity))
  }
  if (process.env.GITHUB_STEP_SUMMARY != null) {
    await appendFile(process.env.GITHUB_STEP_SUMMARY, comparison(pr, base, found, Infinity))
  }
  if (process.env.GITHUB_OUTPUT != null) {
    await appendFile(process.env.GITHUB_OUTPUT, `has_changes=${String(hasChanges(pr, base, found))}\n`)
  }
}

if (require.main === module) {
  run().catch(reason => {
    console.error(reason)
    process.exit(1)
  })
}
