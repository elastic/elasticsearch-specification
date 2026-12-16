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

const fs = require('fs');
const path = require('path');
const { parseDocument: yamlParseDocument } = require('yaml');
const { convertRequests, loadSchema, UnsupportedEndpointError } = require('@elastic/request-converter');
const {parseRequest} = require("@elastic/request-converter/dist/parse");
const {JavaCaller} = require("java-caller");

// Language slug -> name, shared with the example coverage report. Java is generated separately below.
const LANGUAGE_NAMES = require('./languages.json');
const LANGUAGES = Object.values(LANGUAGE_NAMES).filter(lang => lang !== 'Java');
const SLUGS = Object.fromEntries(Object.entries(LANGUAGE_NAMES).map(([slug, lang]) => [lang, slug]));

// The C# converter runs out of process in a .NET WASM bundle and has known
// endpoint-coverage gaps; a failed conversion skips that language for the
// example instead of aborting the whole run. CLI is the same when the schema
// has no command for the API, or when @elastic/request-converter-cli is missing.
const BEST_EFFORT_LANGUAGES = new Set(['C#', 'CLI']);

const LANGUAGE_OPTIONS = {
  'C#': {
    client_call_format: 'inline',
    client_call_style: 'async',
    emit_usings: false,
  },
};
const conversionFailures = [];

const EXAMPLES_JSON = 'docs/examples/languageExamples.json';
let languageExamples = {};

// Endpoints a client does not ship, by language slug. The coverage report marks them not applicable.
const UNSUPPORTED_JSON = 'docs/examples/unsupportedEndpoints.json';
// java-request-converter exits with this status when the Java client has no method for the endpoint.
const JAVA_UNSUPPORTED_ENDPOINT = 2;
const unsupportedEndpoints = {};
// Endpoints a request example was converted for; probeEndpoint() covers the others.
const converted = new Set();

const markUnsupported = (lang, api) => (unsupportedEndpoints[SLUGS[lang]] ??= new Set()).add(api);
const markSupported = (lang, api) => unsupportedEndpoints[SLUGS[lang]]?.delete(api);

function runJava(partialRequest) {
  const java = new JavaCaller({
    minimumJavaVersion: 21,
    jar: process.env.JAVA_ES_REQUEST_CONVERTER_JAR,
  });
  const javaReqs = [{
    api: partialRequest.api,
    params: getCodeGenParamNames(partialRequest.params, partialRequest.request),
    query: partialRequest.query,
    body: partialRequest.body ?? {},
  }];
  return java.run([JSON.stringify(javaReqs)]);
}

// An endpoint without a request example is never converted, so a client that doesn't ship it
// would count as a gap. Convert a minimal request built from its first URL and keep only the
// verdict: path parameters get their own name as a placeholder value.
async function probeEndpoint(endpoint) {
  const url = endpoint.urls[0];
  let partialRequest;
  try {
    partialRequest = await parseRequest(`${url.methods[0]} ${url.path.replace(/\{(\w+)\}/g, '$1')}`);
  } catch {
    return;
  }
  // A placeholder can match another endpoint's URL.
  if (partialRequest.api !== endpoint.name) {
    return;
  }
  for (const lang of BEST_EFFORT_LANGUAGES) {
    try {
      await convertRequests(partialRequest.source, lang, LANGUAGE_OPTIONS[lang] ?? {});
      markSupported(lang, endpoint.name);
    } catch (err) {
      if (err instanceof UnsupportedEndpointError) {
        markUnsupported(lang, endpoint.name);
      }
    }
  }
  if (process.env.JAVA_ES_REQUEST_CONVERTER_JAR) {
    const { status } = await runJava(partialRequest);
    if (status === JAVA_UNSUPPORTED_ENDPOINT) {
      markUnsupported('Java', endpoint.name);
    }
    else if (!status) {
      markSupported('Java', endpoint.name);
    }
  }
}

async function generateLanguages(example) {
  const doc = yamlParseDocument(await fs.promises.readFile(example, 'utf8'));
  const data = doc.toJS();
  let request = data.method_request;
  if (data.value) {
    if (typeof data.value === 'string') {
      request += '\n' + data.value;
    }
    else {
      request += '\n' + JSON.stringify(data.value);
    }
  }
  if (data.alternatives) {
    languageExamples[example] = data.alternatives;
    delete data.alternatives;
  }
  const partialRequest = await parseRequest(request);
  converted.add(partialRequest.api);
  let alternatives = [];
  for (const lang of LANGUAGES) {
    try {
      alternatives.push({
        language: lang,
        code: (await convertRequests(request, lang, LANGUAGE_OPTIONS[lang] ?? {})).trim(),
      });
      // The client ships the endpoint now.
      markSupported(lang, partialRequest.api);
    } catch (err) {
      if (!BEST_EFFORT_LANGUAGES.has(lang)) {
        throw err;
      }
      // The .NET converter sends the code when the client doesn't ship the endpoint (elastic/elasticsearch-net#9029).
      const api = err instanceof UnsupportedEndpointError && err.api;
      if (api) {
        markUnsupported(lang, api);
      }
      conversionFailures.push({ example, lang, message: err.message });
    }
  }
  alternatives = alternatives.concat((languageExamples[example] ?? []).filter(pair => !LANGUAGES.includes(pair.language)));

  // Java examples are generated by an out-of-process jar (the java-request-converter),
  // driven here via java-caller. It runs whenever the jar path is provided through
  // JAVA_ES_REQUEST_CONVERTER_JAR, so a single `generate-language-examples` target
  // covers every language; when the variable is unset (e.g. local runs without the
  // jar) Java is simply skipped.
  if (process.env.JAVA_ES_REQUEST_CONVERTER_JAR) {
    const {status, stdout, stderr} = await runJava(partialRequest);
    if (status === JAVA_UNSUPPORTED_ENDPOINT) {
      markUnsupported('Java', partialRequest.api);
      // A Java example cached from before the client dropped the endpoint would count as covered.
      alternatives = alternatives.filter(pair => pair.language !== "Java");
    }
    else if (status) {
      console.log(stderr);
      console.log(partialRequest.source);
    }
    else {
      const alternative_java = [];
      alternative_java.push({
        language: "Java",
        code: stdout,
      });
      markSupported('Java', partialRequest.api);
      // replace old java examples
      alternatives = alternatives.filter(pair => pair.language !== "Java");
      alternatives = alternatives.concat(alternative_java);
    }
  }

  doc.delete('alternatives');
  languageExamples[example] = alternatives;
  await fs.promises.writeFile(example, doc.toString({lineWidth: 132}));
}

async function* walkExamples(dir) {
  for await (const d of await fs.promises.opendir(dir)) {
    const entry = path.join(dir, d.name);
    if (d.isDirectory()) {
      yield* walkExamples(entry);
    }
    else if (d.isFile() && entry.includes('/examples/request/') && entry.endsWith('.yaml')) {
      yield entry;
    }
  }
}

function getCodeGenParamNames(
    params,
    request,
){
  for (const [key, value] of Object.entries(params)) {
    if (request?.path) {
      for (const prop of request.path) {
        if (prop.name === key && prop.codegenName !== undefined) {
          delete params[key];
          params[prop.codegenName] = value;
        }
      }
    }
  }
  return params;
}

async function main() {
  let count = 0;
  let errors = 0;
  const SCHEMA_JSON = 'output/schema/schema.json';
  await loadSchema(SCHEMA_JSON);
  if (fs.existsSync(EXAMPLES_JSON)) {
    languageExamples = JSON.parse(await fs.promises.readFile(EXAMPLES_JSON, 'utf8'));
  }
  // Start from the previous exclusions: an endpoint leaves the list only when a conversion succeeds,
  // so an endpoint without examples, or Java when the jar isn't set, keeps its exclusion.
  // shortcut: an endpoint removed from the specification stays listed; the report ignores it.
  if (fs.existsSync(UNSUPPORTED_JSON)) {
    const previous = JSON.parse(await fs.promises.readFile(UNSUPPORTED_JSON, 'utf8'));
    for (const [slug, apis] of Object.entries(previous)) {
      unsupportedEndpoints[slug] = new Set(apis);
    }
  }
  const seen = new Set();
  for await (const example of walkExamples('./specification/')) {
    seen.add(example);
    try {
      await generateLanguages(example);
    }
    catch (err) {
      console.log(`${example}: ${err}`);
      errors += 1;
    }
    count += 1;
  }
  for (const key of Object.keys(languageExamples)) {
    if (!seen.has(key)) {
      delete languageExamples[key];
    }
  }
  const schema = JSON.parse(await fs.promises.readFile(SCHEMA_JSON, 'utf8'));
  const unconverted = schema.endpoints.filter(endpoint => !converted.has(endpoint.name) && endpoint.urls.length > 0);
  for (const endpoint of unconverted) {
    await probeEndpoint(endpoint);
  }
  console.log(`${unconverted.length} endpoints without a request example probed.`);
  await fs.promises.writeFile(EXAMPLES_JSON, JSON.stringify(languageExamples, null, 2));
  const unsupported = Object.fromEntries(Object.entries(unsupportedEndpoints).map(([slug, apis]) => [slug, [...apis].sort()]));
  await fs.promises.writeFile(UNSUPPORTED_JSON, JSON.stringify(unsupported, null, 2) + '\n');
  console.log(`${count} examples processed, ${errors} errors.`);
  if (conversionFailures.length > 0) {
    console.log(`\n${conversionFailures.length} best-effort conversions skipped:`);
    for (const failure of conversionFailures) {
      console.log(`  [${failure.lang}] ${failure.example}: ${failure.message}`);
    }
  }
}

main();
