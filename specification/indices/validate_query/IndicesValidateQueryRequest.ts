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
  Indices,
  MediaType,
  Routing,
  SliceIds
} from '@_types/common'
import { QueryContainer } from '@_types/query_dsl/abstractions'
import { Operator } from '@_types/query_dsl/Operator'

/**
 * Validate a query.
 *
 * Validates a query without running it.
 * @rest_spec_name indices.validate_query
 * @availability stack since=1.3.0 stability=stable
 * @availability serverless stability=stable visibility=public
 * @doc_id search-validate
 * @index_privileges view_index_metadata, manage
 */
export interface Request extends RequestBase {
  urls: [
    {
      path: '/_validate/query'
      methods: ['GET', 'POST']
    },
    {
      path: '/{index}/_validate/query'
      methods: ['GET', 'POST']
    }
  ]
  path_parts: {
    /**
     * Comma-separated list of data streams, indices, and aliases to search.
     * Supports wildcards (`*`).
     * To search all data streams or indices, omit this parameter or use `*` or `_all`.
     */
    index?: Indices
  }
  request_media_type: MediaType.Json
  response_media_type: MediaType.Json
  query_parameters: {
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
     * If `true`, the validation is executed on all shards instead of one random shard per index.
     * @server_default false
     */
    all_shards?: boolean
    /**
     * Analyzer to use for the query string.
     * This parameter can only be used when the `q` query string parameter is specified.
     */
    analyzer?: string
    /**
     * If `true`, wildcard and prefix queries are analyzed.
     * @server_default false
     */
    analyze_wildcard?: boolean
    /**
     * The default operator for query string query: `and` or `or`.
     * @server_default or
     */
    default_operator?: Operator
    /**
     * Field to use as default where no field prefix is given in the query string.
     * This parameter can only be used when the `q` query string parameter is specified.
     */
    df?: string
    /**
     * Type of index that wildcard patterns can match.
     * If the request can target data streams, this argument determines whether wildcard expressions match hidden data streams.
     * Supports comma-separated values, such as `open,hidden`.
     * @server_default open
     */
    expand_wildcards?: ExpandWildcards
    /**
     * If `true`, the response returns detailed information if an error has occurred.
     * @server_default false
     */
    explain?: boolean
    /**
     * If `false`, the request returns an error if it targets a concrete (non-wildcarded)
     * index, alias, or data stream that is missing, closed, or otherwise unavailable.
     * If `true`, unavailable concrete targets are silently ignored.
     * @server_default false
     */
    ignore_unavailable?: boolean
    /**
     * If `true`, format-based query failures (such as providing text to a numeric field) in the query string will be ignored.
     * @server_default false
     */
    lenient?: boolean
    /**
     * If `true`, returns a more detailed explanation showing the actual Lucene query that will be executed.
     * @server_default false
     */
    rewrite?: boolean
    /**
     * Query in the Lucene query string syntax.
     */
    q?: string
    /**
     * A custom value used to route operations to a specific shard.
     * Not allowed when `index.slice.enabled` is `true` for the target index; use `_slice` instead.
     * @availability stack since=9.5.0 stability=stable
     * @availability serverless stability=stable
     */
    routing?: Routing
    /**
     * The slices to target in slice indices (`index.slice.enabled` set to `true`): a single slice or a comma-separated list, such as `slice_a,slice_b`.
     * Required when any targeted index is a slice index. Cannot be combined with `routing`.
     * @availability stack since=9.7.0 stability=tech_preview
     * @availability serverless stability=tech_preview visibility=public
     * @codegen_name route_slice
     * @ext_doc_id slice-indices
     */
    _slice?: SliceIds
  }
  body?: {
    /**
     * The query to validate, written in Query DSL.
     */
    query?: QueryContainer
  }
}
