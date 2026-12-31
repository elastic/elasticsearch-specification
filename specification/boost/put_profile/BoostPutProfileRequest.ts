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
import { MediaType, Name } from '@_types/common'
import { Duration } from '@_types/Time'
import { BoostProfile } from '@boost/_types/BoostProfile'

/**
 * Create or update a boost profile.
 *
 * A boost profile sets how much search capacity the regular indices or the data streams that use it get.
 * Boost rules apply the profile to indices or data streams.
 * A boost profile on indices cannot be changed to apply to data streams, nor conversely.
 * Builtin profiles cannot be updated.
 * The response status is `201` when the profile is created and `200` when it replaces an existing profile.
 *
 * This API is available only in Elasticsearch Serverless VectorDB projects.
 * @rest_spec_name boost.put_profile
 * @availability serverless stability=experimental visibility=public
 * @cluster_privileges manage_boost_profiles,manage
 * @doc_id boost-put-profile
 * @doc_tag boost_profiles
 */
export interface Request extends RequestBase {
  urls: [
    {
      path: '/_boost/profile/{name}'
      methods: ['PUT']
    }
  ]
  request_media_type: MediaType.Json
  response_media_type: MediaType.Json
  path_parts: {
    /**
     * The name of the boost profile.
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
  /** @codegen_name profile */
  body: BoostProfile
}
