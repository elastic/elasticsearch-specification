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
   * The fields in the source indices that the enrich policy adds to incoming documents.
   * If one of these fields is inside a nested field, the policy execution fails.
   *
   * An enrich processor can use object fields as enrich fields.
   * An ES|QL `ENRICH` command returns an error if a requested enrich field is an object field.
   * List each field inside the object by name instead.
   */
  enrich_fields: Fields
  /**
   * A list of one or more source indices that store enrich data as documents.
   */
  indices: Indices
  /**
   * The field in the source indices that is used to match incoming documents.
   */
  match_field: Field
  query?: QueryContainer
  name?: Name
  elasticsearch_version?: string
}
