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

import { IndexPattern, Metadata, Name } from '@_types/common'
import { long } from '@_types/Numeric'

/**
 * A boost rule of the project, as the get boost rule API and explain API return it. It applies a boost profile to the
 * regular indices or the data streams whose names match its index pattern, depending on the type of the profile.
 */
export class BoostRule {
  /**
   * The name of the rule.
   */
  name: Name
  /**
   * The name or wildcard pattern that the rule matches against the names of the regular indices or the data streams,
   * depending on the type of the boost profile.
   */
  index_pattern: IndexPattern
  /**
   * The name of the boost profile that the rule applies.
   */
  boost_profile: Name
  /**
   * The priority of the rule.
   * When several rules match an index or a data stream, the rule with the highest priority applies.
   * With the same priority, a rule with an exact name applies before a rule with a wildcard pattern, which applies before a rule with `*`.
   */
  priority: long
  /**
   * If `true`, the rule is built in.
   * The `default_indices` and `default_data_streams` rules are built in. Only their `boost_profile` can be
   * updated, and they cannot be deleted.
   */
  is_builtin: boolean
  /**
   * The metadata of the rule.
   */
  _meta?: Metadata
}

/**
 * A boost rule with its name, as the simulate boost API accepts it.
 */
export class SimulatedBoostRule {
  /**
   * The name of the rule.
   * An existing rule with this name is replaced for the simulation.
   * It must not be empty, start with `_`, `-` or `+`, be `.` or `..`, or contain `#`, `:`, a space, or one of `\ / * ? " < > | ,`.
   * It must not be longer than 255 bytes (note that it is bytes, so multi-byte characters will reach the limit faster).
   */
  name: Name
  /**
   * A single name or wildcard pattern that the rule matches against the names of the regular indices or the data streams,
   * depending on the type of the boost profile.
   * It must not be empty, start with `_`, `-` or `+`, be `.` or `..`, or contain `#`, `:`, a space, or one of `\ / ? " < > | ,`.
   * It must not be longer than 255 bytes (note that it is bytes, so multi-byte characters will reach the limit faster).
   */
  index_pattern: IndexPattern
  /**
   * The name of an existing boost profile that the rule applies.
   */
  boost_profile: Name
  /**
   * The priority of the rule. It must not be negative, except for the `default_indices` and `default_data_streams` rules, where it must be `-100`.
   * When several rules match an index or a data stream, the rule with the highest priority applies.
   * With the same priority, a rule with an exact name applies before a rule with a wildcard pattern, which applies before a rule with `*`.
   * Two rules that can match the same name must not have the same priority and the same kind of pattern: an exact name, a wildcard pattern, or `*`.
   * @server_default 0
   */
  priority?: long
  /**
   * Optional metadata about the rule.
   * The keys must not start with `_`, and the metadata must not be larger than 1024 bytes when serialized as JSON.
   */
  _meta?: Metadata
}
