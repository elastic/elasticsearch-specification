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

import { Metadata, Name } from '@_types/common'
import { double } from '@_types/Numeric'
import { Duration } from '@_types/Time'
import { Stringified } from '@spec_utils/Stringified'

/**
 * A boost profile, as the create or update boost profile API accepts it.
 * The `type` of the profile sets whether it applies to regular indices or to data streams.
 * @variants internal tag='type'
 */
export type BoostProfile = IndicesBoostProfile | DataStreamsBoostProfile

/**
 * The fields of a boost profile for regular indices.
 */
export class IndicesBoostProfileFields {
  /**
   * The lowest boost of the indices that use the profile.
   * In VectorDB projects, it must be a whole number that is at least `1`.
   */
  min_boost: double
  /**
   * The highest boost of the indices that use the profile.
   * In VectorDB projects, it must be a whole number that is at most `20`, or `2` in trial projects.
   * It must not be smaller than `min_boost`.
   */
  max_boost: double
  /**
   * If `true`, the data of the indices is loaded in the cache of the search nodes before it is searched.
   * @server_default true
   */
  prewarm?: boolean
  /**
   * If `true`, the data of the indices is kept in the cache of the search nodes.
   * It requires `prewarm` to be `true`.
   * @server_default true
   */
  pinned?: boolean
  /**
   * Optional metadata about the profile.
   * The keys must not start with `_`, and the metadata must not be larger than 1024 bytes when serialized as JSON.
   */
  _meta?: Metadata
}

/**
 * The fields of a boost profile for data streams.
 * The data of a data stream is in one of three periods by its age: `recent`, then `standard`, then `background`.
 */
export class DataStreamsBoostProfileFields {
  /**
   * The period of the most recent data, up to its `max_age`.
   */
  recent: BoostAgePeriod
  /**
   * The period of the data that is older than the `recent` period, up to its `max_age`.
   * Its `max_age` must not be smaller than the `max_age` of the `recent` period.
   */
  standard: BoostAgePeriod
  /**
   * The period of the data that is older than the `standard` period.
   */
  background: BoostBackgroundPeriod
  /**
   * Optional metadata about the profile.
   * The keys must not start with `_`, and the metadata must not be larger than 1024 bytes when serialized as JSON.
   */
  _meta?: Metadata
}

/**
 * A boost profile for regular indices.
 */
export class IndicesBoostProfile extends IndicesBoostProfileFields {
  /**
   * The profile applies to regular indices.
   */
  type: 'indices'
}

/**
 * A boost profile for data streams.
 */
export class DataStreamsBoostProfile extends DataStreamsBoostProfileFields {
  /**
   * The profile applies to data streams.
   */
  type: 'data_streams'
}

/**
 * A boost period of a data streams boost profile, for the data up to an age.
 */
export class BoostAgePeriod {
  /**
   * The lowest boost of the data in the period.
   * In VectorDB projects, it must be `1`.
   */
  min_boost: double
  /**
   * The highest boost of the data in the period.
   * In VectorDB projects, it must be `1`.
   */
  max_boost: double
  /**
   * The age of the oldest data in the period, inclusive.
   * In a request, it must be `0` or use the `h` (hours) or `d` (days) unit.
   */
  max_age: Duration
}

/**
 * The boost period of a data streams boost profile for the oldest data. It has no age limit.
 */
export class BoostBackgroundPeriod {
  /**
   * The lowest boost of the data in the period.
   * In VectorDB projects, it must be `1`.
   */
  min_boost: double
  /**
   * The highest boost of the data in the period.
   * In VectorDB projects, it must be `1`.
   */
  max_boost: double
}

/**
 * A boost profile with its name, as the simulate boost API accepts it.
 * @variants internal tag='type'
 */
export type SimulatedBoostProfile =
  | SimulatedIndicesBoostProfile
  | SimulatedDataStreamsBoostProfile

export class SimulatedIndicesBoostProfile extends IndicesBoostProfileFields {
  /**
   * The profile applies to regular indices.
   */
  type: 'indices'
  /**
   * The name of the profile.
   * An existing profile with this name is replaced for the simulation.
   * It must not be empty, start with `-` or `+`, be `.` or `..`, or contain `#`, `:`, a space, or one of `\ / * ? " < > | ,`.
   * It must not be longer than 255 bytes (note that it is bytes, so multi-byte characters will reach the limit faster).
   * It must not start with `_`, except for the name of a builtin profile. A builtin profile cannot be changed: the body must have
   * the values of the stored profile, and the simulation gets the indices or the data streams that it applies to.
   */
  name: Name
}

export class SimulatedDataStreamsBoostProfile extends DataStreamsBoostProfileFields {
  /**
   * The profile applies to data streams.
   */
  type: 'data_streams'
  /**
   * The name of the profile.
   * An existing profile with this name is replaced for the simulation.
   * It must not be empty, start with `-` or `+`, be `.` or `..`, or contain `#`, `:`, a space, or one of `\ / * ? " < > | ,`.
   * It must not be longer than 255 bytes (note that it is bytes, so multi-byte characters will reach the limit faster).
   * It must not start with `_`, except for the name of a builtin profile. A builtin profile cannot be changed: the body must have
   * the values of the stored profile, and the simulation gets the indices or the data streams that it applies to.
   */
  name: Name
}

/**
 * A boost profile of the project, as the get boost profile API returns it.
 * @variants internal tag='type'
 */
export type BoostProfileRead =
  | IndicesBoostProfileRead
  | DataStreamsBoostProfileRead

export class BoostProfileReadBase {
  /**
   * The name of the profile.
   */
  name: Name
  /**
   * If `true`, the profile is built in.
   * A builtin profile has a name that starts with `_`, and it cannot be updated or deleted.
   */
  is_builtin: boolean
  /**
   * The metadata of the profile.
   */
  _meta?: Metadata
}

export class IndicesBoostProfileRead extends BoostProfileReadBase {
  /**
   * The profile applies to regular indices.
   */
  type: 'indices'
  /**
   * The lowest boost of the indices that use the profile.
   */
  min_boost: double
  /**
   * The highest boost of the indices that use the profile.
   */
  max_boost: double
  /**
   * If `true`, the data of the indices is loaded in the cache of the search nodes before it is searched.
   */
  prewarm: Stringified<boolean>
  /**
   * If `true`, the data of the indices is kept in the cache of the search nodes.
   */
  pinned: Stringified<boolean>
}

export class DataStreamsBoostProfileRead extends BoostProfileReadBase {
  /**
   * The profile applies to data streams.
   */
  type: 'data_streams'
  /**
   * The period of the most recent data.
   */
  recent: BoostAgePeriod
  /**
   * The period of the data that is older than the `recent` period.
   */
  standard: BoostAgePeriod
  /**
   * The period of the data that is older than the `standard` period.
   */
  background: BoostBackgroundPeriod
}
