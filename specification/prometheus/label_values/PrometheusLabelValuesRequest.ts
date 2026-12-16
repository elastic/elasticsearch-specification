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
import { integer } from '@_types/Numeric'

/**
 * Get Prometheus label values.
 *
 * Get the sorted deduplicated values of one label on the matching time series.
 * Label names can use the OpenMetrics `U__` encoding for characters that are not valid in Prometheus label names.
 * An unknown label returns an empty list.
 * The endpoint mirrors the Prometheus `/api/v1/label/{name}/values` endpoint.
 * @rest_spec_name prometheus.label_values
 * @availability stack since=9.4.0 stability=tech_preview visibility=public
 * @availability serverless stability=tech_preview visibility=public
 * @doc_id prometheus-label-values
 * @doc_tag prometheus
 * @index_privileges read
 */
export interface Request extends RequestBase {
  urls: [
    {
      path: '/_prometheus/api/v1/label/{name}/values'
      methods: ['GET']
    },
    {
      path: '/_prometheus/{index}/api/v1/label/{name}/values'
      methods: ['GET']
    }
  ]
  path_parts: {
    /**
     * The name of the label.
     *
     * On Serverless and on Elasticsearch 9.7.0 and later, a one-day read limit applies when this path part is `__name__`.
     * Values of any other label use the requested range.
     */
    name: string
    /**
     * An index expression that restricts which indices are considered, for example `metrics-generic.prometheus-*`.
     * If you omit it, the default expression `metrics-*` is used.
     * Only indices with `index.mode: time_series` are considered.
     * An alias is accepted and index privileges are checked against that alias name.
     */
    index?: IndexName
  }
  response_media_type: MediaType.Json
  query_parameters: {
    /**
     * Repeated series selectors, for example `up{job="prometheus"}`. If you omit all of them, every series in the time range is considered.
     * @codegen_name match
     */
    'match[]'?: string[]
    /**
     * The start of the time range, as an RFC 3339 timestamp or Unix time in seconds.
     * Defaults to 24 hours before `end`.
     *
     * On Serverless and on Elasticsearch 9.7.0 and later, when `name` is `__name__`, this value is the lower bound of the range.
     * If it is at most one day before `end`, the endpoint reads from this value.
     * If it is earlier than that, the endpoint instead reads from one day before `end`, and the response includes a warning.
     * The default of 24 hours before `end` is within that limit, so it is read in full.
     * Values of any other label use the requested range.
     *
     * On Elasticsearch 9.7.0 and later, `esql.query.metrics_info_max_time_range` changes how far before `end` this value is honored.
     * To remove the limit, use a setting value of `-1`.
     * `esql.query.metrics_info_max_time_range` is not available on Serverless.
     */
    start?: string
    /**
     * The end of the time range, as an RFC 3339 timestamp or Unix time in seconds.
     * Defaults to the current time.
     *
     * On Serverless and on Elasticsearch 9.7.0 and later, when `name` is `__name__`, this value is the upper bound of the range.
     * The one-day limit is counted back from this value: the endpoint reads the most recent day that ends at `end`, or from `start` if `start` is later than one day before `end`.
     * The limit does not move `end`.
     * If this value is in the future, the limit is counted back from the current time instead.
     * Values of any other label use the requested range.
     *
     * On Elasticsearch 9.7.0 and later, `esql.query.metrics_info_max_time_range` changes how far back from this value is read.
     * To remove the limit, use a setting value of `-1`.
     * `esql.query.metrics_info_max_time_range` is not available on Serverless.
     */
    end?: string
    /**
     * The maximum number of label values to return.
     * `0` means no limit from the request.
     * The cluster can still truncate the response with the `esql.query.result_truncation_max_size` setting.
     * @server_default 0
     */
    limit?: integer
  }
}
