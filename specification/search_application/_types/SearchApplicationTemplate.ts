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

import { Script } from '@_types/Scripting'
import { Dictionary } from '@spec_utils/Dictionary'
import { UserDefinedValue } from '@spec_utils/UserDefinedValue'

export class SearchApplicationTemplate {
  /**
   * The associated mustache template.
   */
  script: Script
  /**
   * The JSON schema that validates the parameters of search application search and render query requests.
   * It must be a valid JSON Schema of draft 07.
   * If it is not specified, Elasticsearch does not validate the parameters before it applies them to the template.
   * @availability stack since=8.9.0
   * @availability serverless
   */
  dictionary?: Dictionary<string, UserDefinedValue>
}
