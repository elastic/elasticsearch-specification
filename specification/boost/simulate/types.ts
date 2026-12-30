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

import { Name } from '@_types/common'
import { long } from '@_types/Numeric'
import { SimulatedBoostProfile } from '@boost/_types/BoostProfile'
import { BoostRule, SimulatedBoostRule } from '@boost/_types/BoostRule'

/**
 * @variants container
 */
export class BoostSimulation {
  /**
   * The boost rule to simulate, in the body format of the create boost rule API, with a required name.
   */
  rule?: SimulatedBoostRule
  /**
   * The boost profile to simulate, in the body format of the create or update boost profile API, with its name.
   */
  profile?: SimulatedBoostProfile
}

export class BoostTotalStorage {
  /**
   * Why the storage sizes could not be computed, for example a missing `read_boost_profiles` privilege for a rule.
   * When it is present, the sizes are missing.
   */
  error?: string
  /**
   * The total size in bytes of the regular indices.
   */
  storage_size_in_bytes?: long
  /**
   * The total sizes in bytes of the data streams, by boost period.
   */
  storage_sizes_in_bytes?: BoostPeriodStorageSizes
}

export class BoostSimulationEntry {
  /**
   * The name of the boost profile that applies, from the first rule in `matches`.
   */
  boost_profile: Name
  /**
   * The boost rules that match the name, ordered from the rule that applies to the rule that would apply last.
   */
  matches: BoostRule[]
  /**
   * The size in bytes of the regular index.
   * It is present only with `storage_size` set to `true`, where the rule or the profile applies.
   */
  storage_size_in_bytes?: long
  /**
   * The sizes in bytes of the data stream, by the boost period of its data.
   * It is present only with `storage_size` set to `true`, where the rule or the profile applies.
   */
  storage_sizes_in_bytes?: BoostPeriodStorageSizes
  /**
   * Why the size could not be computed, for example a shard without a ready search copy until the timeout.
   */
  storage_size_error?: string
}

export class BoostPeriodStorageSizes {
  /**
   * The size in bytes of the data in the `recent` period.
   */
  recent: long
  /**
   * The size in bytes of the data in the `standard` period.
   */
  standard: long
  /**
   * The size in bytes of the data in the `background` period.
   */
  background: long
}
