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
import {
  ExpandWildcards,
  MediaType,
  Names,
  ProjectRouting
} from '@_types/common'
import { IndexMode } from '@indices/_types/DataStream'

/**
 * Resolve indices.
 *
 * Resolve the names and/or index patterns for indices, aliases, and data streams.
 * Multiple patterns and remote clusters are supported.
 * @rest_spec_name indices.resolve_index
 * @availability stack since=7.9.0 stability=stable
 * @availability serverless stability=stable visibility=public
 * @doc_id indices-resolve-index-api
 * @index_privileges view_index_metadata
 */
export interface Request extends RequestBase {
  urls: [
    {
      path: '/_resolve/index/{name}'
      methods: ['GET', 'POST']
    }
  ]
  path_parts: {
    /**
     * Comma-separated name(s) or index pattern(s) of the indices, aliases, and data streams to resolve.
     * Resources on remote clusters can be specified using the `<cluster>`:`<name>` syntax.
     */
    name: Names
  }
  response_media_type: MediaType.Json
  query_parameters: {
    /**
     * Type of index that wildcard patterns can match.
     * If the request can target data streams, this argument determines whether wildcard expressions match hidden data streams.
     * Supports comma-separated values, such as `open,hidden`.
     * @server_default open
     */
    expand_wildcards?: ExpandWildcards
    /**
     * If `false`, the request returns an error if it targets a concrete (non-wildcarded)
     * index, alias, or data stream that is missing, closed, or otherwise unavailable.
     * If `true`, unavailable concrete targets are silently ignored.
     * @server_default false
     */
    ignore_unavailable?: boolean
    /**
     * A setting that does two separate checks on the index expression.
     * If `false`, the request returns an error (1) if any wildcard expression
     * (including `_all` and `*`) resolves to zero matching indices or (2) if the
     * complete set of resolved indices, aliases or data streams is empty after all
     * expressions are evaluated. If `true`, index expressions that resolve to no
     * indices are allowed and the request returns an empty result.
     * @server_default true
     */
    allow_no_indices?: boolean
    /**
     * Filter indices by a comma-separated list of index modes, such as `standard`, `lookup`, or `time_series`. Omit `mode` to disable filtering.
     * When an index-mode filter is applied, remote clusters that do not support it are skipped and listed in the response's `skipped_clusters` field.
     * On Elastic Stack, this behavior starts in 9.7.0.
     * @availability stack since=9.2.0 stability=stable
     * @availability serverless stability=stable visibility=public
     */
    mode?: IndexMode | IndexMode[]
  }
  body?: {
    /**
     * Specifies a subset of projects to target using project
     * metadata tags in a subset of Lucene query syntax.
     * Allowed Lucene queries: the _alias tag and a single value (possibly wildcarded).
     * Examples:
     *  _alias:my-project
     *  _alias:_origin
     *  _alias:*pr*
     * Supported in serverless only.
     * @availability serverless stability=stable visibility=feature_flag feature_flag=serverless.cross_project.enabled
     */
    project_routing?: ProjectRouting
  }
}
