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

import { ErrorResponseBase } from '@_types/Base'
import {
  ExpandWildcards,
  Indices,
  ProjectRouting,
  SearchType,
  SliceId
} from '@_types/common'
import { integer, long } from '@_types/Numeric'
import { SearchRequestBody } from '@global/search/_types/SearchRequestBody'
import { ResponseBody as SearchResponse } from '@global/search/SearchResponse'

/**
 * @codegen_names header, body
 */
export type RequestItem = MultisearchHeader | SearchRequestBody

/**
 * Contains parameters used to limit or change the subsequent search body request.
 */
export class MultisearchHeader {
  /**
   * A setting that does two separate checks on the index expression.
   * If `false`, the request returns an error (1) if any wildcard expression
   * (including `_all` and `*`) resolves to zero matching indices or (2) if the
   * complete set of resolved indices, aliases or data streams is empty after all
   * expressions are evaluated. If `true`, index expressions that resolve to no
   * indices are allowed and the request returns an empty result.
   */
  allow_no_indices?: boolean
  expand_wildcards?: ExpandWildcards
  /**
   * If `false`, the request returns an error if it targets a concrete (non-wildcarded)
   * index, alias, or data stream that is missing, closed, or otherwise unavailable.
   * If `true`, unavailable concrete targets are silently ignored.
   */
  ignore_unavailable?: boolean
  index?: Indices
  preference?: string
  project_routing?: ProjectRouting
  request_cache?: boolean
  /**
   * A custom value used to route operations to a specific shard, or multiple comma separated values.
   * Not allowed when `index.slice.enabled` is `true` for the target index; use `_slice` instead.
   */
  routing?: string
  search_type?: SearchType
  ccs_minimize_roundtrips?: boolean
  allow_partial_search_results?: boolean
  ignore_throttled?: boolean
  /**
   * The slices to search in slice indices (`index.slice.enabled` set to `true`): a single slice or a comma-separated list, such as `slice_a,slice_b`.
   * It overrides the `_slice` query parameter. Required when the search targets a slice index, unless the `_slice` query parameter is set.
   * @availability stack since=9.7.0 stability=tech_preview
   * @availability serverless stability=tech_preview visibility=public
   * @codegen_name route_slice
   * @ext_doc_id slice-indices
   */
  _slice?: SliceId
}

export class MultiSearchResult<TDocument> {
  took: long
  responses: Array<ResponseItem<TDocument>>
}

/** @codegen_names result, failure */
export type ResponseItem<TDocument> =
  | MultiSearchItem<TDocument>
  | ErrorResponseBase

export class MultiSearchItem<TDocument> extends SearchResponse<TDocument> {
  status: integer
}
