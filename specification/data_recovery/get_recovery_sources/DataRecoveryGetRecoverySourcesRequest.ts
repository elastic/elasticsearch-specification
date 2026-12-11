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
import { integer } from '@_types/Numeric'
import { Duration } from '@_types/Time'
import { MediaType } from '@_types/common'

/**
 * Get recovery sources.
 *
 * Get the logical sources captured in a backup in the platform-managed data recovery repository.
 * This API is intended for internal operator use. Repository, snapshot, and policy identifiers are not exposed.
 * @rest_spec_name data_recovery.get_recovery_sources
 * @availability serverless visibility=private
 * @doc_id data-recovery-get-recovery-sources
 */
export interface Request extends RequestBase {
  urls: [
    {
      path: '/_data_recovery/backups/{backup_id}/sources'
      methods: ['GET']
    }
  ]
  response_media_type: MediaType.Json
  path_parts: {
    /** The identifier of the backup, as returned when listing backups. */
    backup_id: string
  }
  query_parameters: {
    /**
     * If `true`, include logical sources that were not completely captured in the backup.
     * @server_default false
     */
    include_incomplete_sources?: boolean
    /**
     * The period to wait for the master node.
     * If the master node is not available before the timeout expires, the request fails and returns an error.
     * To indicate that the request should never timeout, set it to `-1`.
     * @server_default 30s
     */
    master_timeout?: Duration
    /**
     * The maximum number of matching sources to return. The value must be between 1 and 1000.
     * @server_default 100
     */
    size?: integer
    /**
     * A comma-separated list of source patterns to match. Wildcards and exclusions prefixed with `-` are supported.
     */
    source_patterns: string | string[]
  }
}
