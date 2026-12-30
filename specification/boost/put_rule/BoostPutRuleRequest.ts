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

import { RequestBase } from '@_types/Base'
import { IndexPattern, MediaType, Metadata, Name } from '@_types/common'
import { long } from '@_types/Numeric'
import { Duration } from '@_types/Time'

/**
 * Create or update a boost rule.
 *
 * A boost rule applies a boost profile to the regular indices or the data streams whose names match its index pattern.
 * A rule on indices cannot be changed to apply to data streams, nor conversely.
 * Builtin rules cannot be updated, except for the `default_indices` and `default_data_streams` rules for which
 * their `boost_profile` can be updated (and the request must keep their existing `index_pattern`, `priority` (`-100`),
 * and send no `_meta`).
 * The response status is `201` when the rule is created and `200` when it replaces an existing rule.
 *
 * This API is available only in Elasticsearch Serverless VectorDB projects.
 * @rest_spec_name boost.put_rule
 * @availability serverless stability=experimental visibility=public
 * @cluster_privileges manage_boost_rules,manage
 * @doc_id boost-put-rule
 * @doc_tag boost_profiles
 */
export interface Request extends RequestBase {
  urls: [
    {
      path: '/_boost/rule/{name}'
      methods: ['PUT']
    }
  ]
  request_media_type: MediaType.Json
  response_media_type: MediaType.Json
  path_parts: {
    /**
     * The name of the rule.
     * It must not be empty, start with `_`, `-` or `+`, be `.` or `..`, or contain `#`, `:`, a space, or one of `\ / * ? " < > | ,`.
     * It must not be longer than 255 bytes (note that it is bytes, so multi-byte characters will reach the limit faster).
     */
    name: Name
  }
  query_parameters: {
    /**
     * The period to wait for the master node.
     * If the master node is not available before the timeout expires, the request fails and returns an error.
     * To indicate that the request should never timeout, set it to `-1`.
     * @server_default 30s
     */
    master_timeout?: Duration
    /**
     * The period to wait for a response from all relevant nodes in the cluster after updating the cluster metadata.
     * If no response is received before the timeout expires, the cluster metadata update still applies but the response will indicate that it was not completely acknowledged.
     * To indicate that the request should never timeout, set it to `-1`.
     * @server_default 30s
     */
    timeout?: Duration
  }
  body: {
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
}
