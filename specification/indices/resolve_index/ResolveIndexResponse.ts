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

import { DataStreamName, Field, Indices, Name } from '@_types/common'
import { IndexMode } from '@indices/_types/DataStream'

export class Response {
  body: {
    indices: ResolveIndexItem[]
    aliases: ResolveIndexAliasItem[]
    data_streams: ResolveIndexDataStreamsItem[]
    /**
     * The configured aliases of remote clusters omitted from the results because they cannot filter by index mode.
     * Only present when the request has a `mode` filter and at least one remote cluster is skipped.
     * @availability stack since=9.7.0 stability=stable
     * @availability serverless stability=stable visibility=public
     */
    skipped_clusters?: string[]
  }
}

export class ResolveIndexItem {
  name: Name
  aliases?: string[]
  attributes: string[]
  data_stream?: DataStreamName
  mode?: IndexMode
}

export class ResolveIndexAliasItem {
  name: Name
  indices: Indices
}

export class ResolveIndexDataStreamsItem {
  name: DataStreamName
  timestamp_field: Field
  backing_indices: Indices
}
