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

import { Field, Fields, Indices, Name } from '@_types/common'
import { QueryContainer } from '@_types/query_dsl/abstractions'
import { SingleKeyDictionary } from '@spec_utils/Dictionary'

export class Summary {
  config: SingleKeyDictionary<PolicyType, Policy>
}

export enum PolicyType {
  geo_match,
  match,
  range
}

export class Policy {
  /**
   * Fields from the source indices to copy onto matching documents.
   * The ingest enrich processor can copy an object field as a whole.
   * ES|QL `ENRICH` adds a column only for each leaf field (a field with a mapping type such as `keyword` or `long`, not an object field).
   * A `nested` field cannot appear in the field path; policy execution fails.
   */
  enrich_fields: Fields
  indices: Indices
  match_field: Field
  query?: QueryContainer
  name?: Name
  elasticsearch_version?: string
}
