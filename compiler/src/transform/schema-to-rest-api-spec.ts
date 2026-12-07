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

// eslint-disable-next-line camelcase -- name exported by the wasm library
import { convert_schema_to_individual_rest_api_spec_files } from 'compiler-wasm-lib'

// Remove the 2 first args ("ts-node", "schema-to-rest-api-spec.ts")
const realArgs = process.argv.slice(2)

try {
  convert_schema_to_individual_rest_api_spec_files(realArgs, '..')
} catch (e) {
  console.log(e)
}
