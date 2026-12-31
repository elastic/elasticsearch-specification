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
import { IndexName, MediaType } from '@_types/common'
import { Duration } from '@_types/Time'

/**
 * Explain boost profiles and rules.
 *
 * Explain which boost profile applies to an index or a data stream, and which boost rules match it.
 * Without an index, the API explains every index and data stream of the project, including hidden and closed ones
 * and the backing and failure indices of data streams, each under its own name.
 * System indices and system data streams are not explained.
 * The response is an object with the name of each index or data stream as a key and its explanation as its value.
 *
 * This API is available only in Elasticsearch Serverless VectorDB projects.
 * @rest_spec_name boost.explain
 * @availability serverless stability=experimental visibility=public
 * @cluster_privileges read_boost_rules,manage_boost_rules,monitor
 * @doc_id boost-explain
 * @doc_tag boost_profiles
 */
export interface Request extends RequestBase {
  urls: [
    {
      path: '/_boost/explain'
      methods: ['GET']
    },
    {
      path: '/_boost/explain/{index}'
      methods: ['GET']
    }
  ]
  response_media_type: MediaType.Json
  path_parts: {
    /**
     * The name of a regular index, a data stream, or a backing or failure index of a data stream.
     * It must not contain `*` or `,`, and it must not be a system index or a system data stream.
     */
    index?: IndexName
  }
  query_parameters: {
    /**
     * The period to wait for the master node.
     * If the master node is not available before the timeout expires, the request fails and returns an error.
     * To indicate that the request should never timeout, set it to `-1`.
     * @server_default 30s
     */
    master_timeout?: Duration
  }
}
