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
import { ErrorBody } from '@prometheus/_types/ErrorBody'
import { Dictionary } from '@spec_utils/Dictionary'

export class Response {
  body: {
    /**
     * The status of the request: `success`.
     */
    status: string
    /**
     * The label sets of the matching series.
     */
    data: Array<Dictionary<string, string>>
    /**
     * Warnings, such as a notice that the results were truncated because of `limit`.
     *
     * On Serverless and on Elasticsearch 9.7.0 and later, a range wider than the time-range limit also adds `series are limited to the most recent [1d] of the time range`.
     * The bracketed value is the limit in effect, `[1d]` by default.
     */
    warnings?: string[]
  }
  exceptions: [
    {
      /**
       * The request is not valid after the handler has started.
       * A failure while reading parameters, such as a missing `match[]`, is the standard Elasticsearch `{ error, status }` body instead, including a form parameter that is also in the query string.
       */
      statusCodes: [400]
      body: ErrorBody
    },
    {
      /**
       * The caller is not allowed to run the query.
       */
      statusCodes: [403]
      body: ErrorBody
    },
    {
      /**
       * On Serverless and on Elasticsearch 9.5.0 and later, form-encoded POST requests are accepted only on authenticated TLS connections.
       * Otherwise the response is `406` with the standard Elasticsearch error body.
       */
      statusCodes: [406]
      body: ErrorResponseBase
    },
    {
      /**
       * The query ran, but the response could not be written.
       */
      statusCodes: [500]
      body: ErrorBody
    }
  ]
}
