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
import { MediaType } from '@_types/common'
import { Duration } from '@_types/Time'
import { BoostSimulation } from './types'

/**
 * Simulate a boost rule or profile.
 *
 * Simulate the creation or the update of one boost rule or one boost profile, and get the regular indices or the data streams that it would apply to.
 * Nothing is stored: the API applies the rule or the profile to a transient copy of the boost configuration of the project, with the same checks as the create or update APIs, except that a builtin profile can be simulated unchanged.
 * A rule or a profile with the name of an existing one replaces it for the simulation.
 *
 * For a rule, the response lists every index or data stream that the rule matches, including those where a rule with a higher priority applies.
 * For a profile, the response lists the indices or the data streams whose applicable rule applies that profile.
 * System indices and system data streams are not listed.
 *
 * This API is available only in Elasticsearch Serverless VectorDB projects.
 * @rest_spec_name boost.simulate
 * @availability serverless stability=experimental visibility=public
 * @cluster_privileges read_boost_rules,manage_boost_rules,monitor
 * @doc_id boost-simulate
 * @doc_tag boost_profiles
 */
export interface Request extends RequestBase {
  urls: [
    {
      path: '/_boost/simulate'
      methods: ['POST']
    }
  ]
  request_media_type: MediaType.Json
  response_media_type: MediaType.Json
  query_parameters: {
    /**
     * The period to wait for the master node.
     * If the master node is not available before the timeout expires, the request fails and returns an error.
     * To indicate that the request should never timeout, set it to `-1`.
     * @server_default 30s
     */
    master_timeout?: Duration
    /**
     * If `true`, the response also has the storage sizes of the indices or the data streams where the rule or the profile applies, and their total in `total_storage`.
     * A size is the raw size in bytes of the files of the shards, as if the rule or the profile applied.
     * The size of a data stream includes its failure store.
     * For a rule, the sizes also require the `read_boost_profiles` cluster privilege.
     * If the sizes cannot be computed at all, for example without that privilege, the response still succeeds, with an `error` in `total_storage` and no sizes.
     * @server_default false
     */
    storage_size?: boolean
    /**
     * With `storage_size` true, this is the period to wait for the shards whose search copies move or are not ready yet.
     * An index or a data stream with a shard that has no size until the timeout has a `storage_size_error` instead of a size, and does not count in the total.
     * @server_default 10s
     */
    timeout?: Duration
  }
  /** @codegen_name simulation */
  body: BoostSimulation
}
