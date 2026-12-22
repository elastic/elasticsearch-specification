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

import { ByteSize } from '@_types/common'
import { long } from '@_types/Numeric'
import { Duration, DurationString } from '@_types/Time'
import { DownsamplingRound } from '@indices/_types/DownsamplingRound'
import { SamplingMethod } from './Downsample'

/**
 * Data stream lifecycle denotes that a data stream is managed by the data stream lifecycle and contains the configuration.
 */
export class DataStreamLifecycle {
  /**
   * If defined, every document added to this data stream will be stored at least for this time frame.
   * Any time after this duration the document could be deleted.
   * When empty, every document in this data stream will be stored indefinitely.
   */
  data_retention?: DurationString

  /**
   * The least amount of time data should be kept by elasticsearch.
   */
  effective_retention?: DurationString

  /**
   * Configuration source that can influence the retention of a data stream.
   */
  retention_determined_by?: RetentionSource
  /**
   * The list of downsampling rounds to execute as part of this downsampling configuration
   */
  downsampling?: DownsamplingRound[]
  /**
   * The method used to downsample the data. There are two options `aggregate` and `last_value`. It requires
   * `downsampling` to be defined. Defaults to `aggregate`.
   */
  downsampling_method?: SamplingMethod
  /**
   * If defined, it turns data stream lifecycle on/off (`true`/`false`) for this data stream. A data stream lifecycle
   * that's disabled (enabled: `false`) will have no effect on the data stream.
   * @server_default true
   */
  enabled?: boolean
  /**
   * The period after which data stream backing indices are automatically converted to partially mounted searchable snapshots.
   * This field is valid only on main data stream lifecycles and cannot be set on failure-store lifecycles.
   * @availability stack since=9.5.0 stability=stable
   * @doc_id dlm-searchable-snapshots
   */
  frozen_after?: DurationString
}

/**
 * Template equivalent of DataStreamLifecycle that allows nullable values.
 */
export class DataStreamLifecycleTemplate {
  /**
   * If defined, every document added to this data stream will be stored at least for this time frame.
   * Any time after this duration the document could be deleted.
   * When empty, every document in this data stream will be stored indefinitely.
   */
  data_retention?: DurationString | null
  /**
   * The list of downsampling rounds to execute as part of this downsampling configuration
   */
  downsampling?: DownsamplingRound[] | null
  /**
   * The method used to downsample the data. There are two options `aggregate` and `last_value`. It requires
   * `downsampling` to be defined. Defaults to `aggregate`.
   */
  downsampling_method?: SamplingMethod | null
  /**
   * If defined, it turns data stream lifecycle on/off (`true`/`false`) for this data stream. A data stream lifecycle
   * that's disabled (enabled: `false`) will have no effect on the data stream.
   * @server_default true
   */
  enabled?: boolean
  /**
   * The period after which data stream backing indices are automatically converted to partially mounted searchable snapshots.
   * This field is valid only on main data stream lifecycles and cannot be set on failure-store lifecycles.
   * @availability stack since=9.5.0 stability=stable
   * @doc_id dlm-searchable-snapshots
   */
  frozen_after?: DurationString | null
}

export enum RetentionSource {
  data_stream_configuration,
  default_global_retention,
  max_global_retention,
  default_failures_retention
}

/**
 * Data stream lifecycle with rollover can be used to display the configuration including the default rollover conditions,
 * if asked.
 */
export class DataStreamLifecycleWithRollover extends DataStreamLifecycle {
  /**
   * The conditions which will trigger the rollover of a backing index as configured by the cluster setting `cluster.lifecycle.default.rollover`.
   * This property is an implementation detail and it will only be retrieved when the query param `include_defaults` is set to true.
   * The contents of this field are subject to change.
   */
  rollover?: DataStreamLifecycleRolloverConditions
}

class DataStreamLifecycleRolloverConditions {
  min_age?: Duration
  // max_age is a string because it can contain a label to signal that it's automatically calculated
  max_age?: string
  min_docs?: long
  max_docs?: long
  min_size?: ByteSize
  max_size?: ByteSize
  min_primary_shard_size?: ByteSize
  max_primary_shard_size?: ByteSize
  min_primary_shard_docs?: long
  max_primary_shard_docs?: long
}

export class DataStreamLifecycleTemplateWithRollover extends DataStreamLifecycleTemplate {
  /**
   * The conditions which will trigger the rollover of a backing index as configured by the cluster setting `cluster.lifecycle.default.rollover`.
   * This property is an implementation detail and it will only be retrieved when the query param `include_defaults` is set to true.
   * The contents of this field are subject to change.
   */
  rollover?: DataStreamLifecycleRolloverConditions
}
