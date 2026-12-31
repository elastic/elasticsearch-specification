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

import { DataStreamName, Name } from '@_types/common'
import { BoostRule } from '@boost/_types/BoostRule'

export class BoostExplanation {
  /**
   * The name of the data stream, for a data stream or for a backing or failure index of a data stream.
   * It is missing for a regular index.
   * The boost profile of the data stream applies to its backing and failure indices.
   */
  data_stream?: DataStreamName
  /**
   * The name of the boost profile that applies, from the first rule in `matches`.
   * It is missing when no rule matches.
   */
  boost_profile?: Name
  /**
   * The boost rules that match the name, ordered from the rule that applies to the rule that would apply last.
   */
  matches: BoostRule[]
}
