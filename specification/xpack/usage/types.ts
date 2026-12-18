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

import { ByteSize, Field, Name } from '@_types/common'
import { double, integer, long, uint, ulong } from '@_types/Numeric'
import {
  Duration,
  DurationValue,
  UnitFloatMillis,
  UnitMillis
} from '@_types/Time'
import { JobStatistics } from '@ml/_types/Job'
import { Statistics } from '@slm/_types/SnapshotLifecycle'
import { Dictionary } from '@spec_utils/Dictionary'

export class Base {
  available: boolean
  enabled: boolean
}

export class Counter {
  active: long
  total: long
}

export class FeatureToggle {
  enabled: boolean
}

export class Invocations {
  total: long
}

export class Archive extends Base {
  indices_count: long
}

export class AlertingExecution {
  actions: Dictionary<string, ExecutionAction>
}

export class AlertingInput {
  input: Dictionary<string, Counter>
  trigger: Dictionary<string, Counter>
}

export class AnalyticsStatistics {
  boxplot_usage: long
  cumulative_cardinality_usage: long
  string_stats_usage: long
  top_metrics_usage: long
  t_test_usage: long
  moving_percentiles_usage: long
  normalize_usage: long
  rate_usage: long
  multi_terms_usage?: long
}

export class Audit extends FeatureToggle {
  outputs?: string[]
}

export class Datafeed {
  count: long
}

/**
 * Usage statistics about logging configuration reported by `_xpack/usage`.
 */
export class Logging {
  /**
   * Search query log configuration.
   */
  querylog: QueryLoggingConfig
  /**
   * ES|QL query log configuration.
   */
  esql: EsqlLoggingConfig
}

export class QueryLoggingConfig {
  /**
   * Whether query logging is enabled.
   */
  enabled: boolean
  /**
   * Whether user information is included in the query log.
   */
  user: boolean
  /**
   * Whether system queries are included in the query log.
   */
  system: boolean
  /**
   * The configured logging threshold, if any.
   */
  threshold?: Duration
}

export class EsqlLoggingConfig {
  /**
   * Whether ES|QL query logging is enabled.
   */
  enabled: boolean
  /**
   * Whether user information is included in the ES|QL query log.
   */
  user: boolean
  /**
   * The configured logging thresholds, keyed by threshold name, if any.
   */
  thresholds?: Dictionary<string, Duration>
}

// eslint-disable-next-line es-spec-validator/no-same-name-as-enclosing-type -- the member data_streams has the name of the class, TODO: add a @codegen_name (#7138)
export class DataStreams extends Base {
  data_streams: long
  indices_count: long
}

/**
 * Usage statistics for data stream lifecycle (DLM), reported by `_xpack/usage` under `data_lifecycle`.
 * Besides `available` and `enabled`, all the following statistics are only present when the feature is enabled.
 */
export class DataStreamLifecycleUsage extends Base {
  /**
   * The number of data streams that have a lifecycle configured.
   */
  count?: long
  /**
   * Whether the default rollover configuration is used by at least one data stream.
   */
  default_rollover_used?: boolean
  /**
   * Statistics about the explicitly configured data retention across data streams.
   */
  data_retention?: DataStreamLifecycleRetentionStats
  /**
   * Statistics about the effective retention (configured or derived from global retention) across data streams.
   */
  effective_retention?: DataStreamLifecycleEffectiveRetentionStats
  /**
   * Statistics about the configured `frozen_after` (searchable snapshot) tier threshold across data streams.
   * @availability stack since=9.5.0
   */
  frozen_after?: DataStreamLifecycleRetentionStats
  /**
   * Statistics about the cluster's global default and maximum retention settings.
   */
  global_retention?: DataStreamLifecycleGlobalRetention
  /**
   * The number of time series data streams without a configured lifecycle that are managed by the minimum lifecycle.
   * Not reported in serverless.
   * @availability stack since=9.6.0 stability=stable
   */
  minimum_lifecycle_count?: long
}

/**
 * The `minimum_millis`, `maximum_millis`, and `average_millis` fields are only present when at least one data stream contributes to these statistics.
 */
export class DataStreamLifecycleThresholdStats {
  /**
   * The smallest configured value in milliseconds.
   */
  minimum_millis?: DurationValue<UnitMillis>
  /**
   * The largest configured value in milliseconds.
   */
  maximum_millis?: DurationValue<UnitMillis>
  /**
   * The average configured value in milliseconds.
   */
  average_millis?: DurationValue<UnitFloatMillis>
}

export class DataStreamLifecycleRetentionStats extends DataStreamLifecycleThresholdStats {
  /**
   * The number of data streams for which this value is configured.
   */
  configured_data_streams: long
}

export class DataStreamLifecycleEffectiveRetentionStats extends DataStreamLifecycleThresholdStats {
  /**
   * The number of data streams for which an effective retention applies.
   */
  retained_data_streams: long
}

export class DataStreamLifecycleGlobalRetention {
  /**
   * Statistics about the cluster's default global retention.
   */
  default: DataStreamLifecycleGlobalRetentionStats
  /**
   * Statistics about the cluster's maximum global retention.
   */
  max: DataStreamLifecycleGlobalRetentionStats
}

/**
 * The `affected_data_streams` and `retention_millis` fields are only present when this global retention is defined.
 */
export class DataStreamLifecycleGlobalRetentionStats {
  /**
   * Whether this global retention is defined for the cluster.
   */
  defined: boolean
  /**
   * The number of data streams affected by this global retention.
   */
  affected_data_streams?: long
  /**
   * The global retention period in milliseconds.
   */
  retention_millis?: DurationValue<UnitMillis>
}

export class DataTierPhaseStatistics {
  node_count: long
  index_count: long
  total_shard_count: long
  primary_shard_count: long
  doc_count: long
  total_size_bytes: long
  primary_size_bytes: long
  primary_shard_size_avg_bytes: long
  primary_shard_size_median_bytes: long
  primary_shard_size_mad_bytes: long
}

export class EqlFeatures {
  join: uint
  joins: EqlFeaturesJoin
  keys: EqlFeaturesKeys
  event: uint
  pipes: EqlFeaturesPipes
  sequence: uint
  sequences: EqlFeaturesSequences
}

export class EqlFeaturesJoin {
  join_queries_two: uint
  join_queries_three: uint
  join_until: uint
  join_queries_five_or_more: uint
  join_queries_four: uint
}

export class EqlFeaturesKeys {
  join_keys_two: uint
  join_keys_one: uint
  join_keys_three: uint
  join_keys_five_or_more: uint
  join_keys_four: uint
}

export class EqlFeaturesPipes {
  pipe_tail: uint
  pipe_head: uint
}

export class EqlFeaturesSequences {
  sequence_queries_three: uint
  sequence_queries_four: uint
  sequence_queries_two: uint
  sequence_until: uint
  sequence_queries_five_or_more: uint
  sequence_maxspan: uint
}

export class ExecutionAction {
  total: Duration
  total_in_ms: DurationValue<UnitMillis>
}

export class ForecastStatistics {
  forecasted_jobs: long
  memory_bytes: JobStatistics
  processing_time_ms: JobStatistics
  records: JobStatistics
  status: Dictionary<string, long>
  total: long
}

export class HealthStatistics extends Base {
  invocations: Invocations
}

export class Phase {
  actions: string[]
  min_age: DurationValue<UnitMillis>
}

export class Phases {
  cold?: Phase
  delete?: Phase
  frozen?: Phase
  hot?: Phase
  warm?: Phase
}

export class IlmPolicyStatistics {
  indices_managed: integer
  phases: Phases
}

export class Ilm {
  policy_count: integer
  policy_stats: IlmPolicyStatistics[]
}

export class IpFilter {
  http: boolean
  transport: boolean
}

export class MlJobForecasts {
  total: long
  forecasted_jobs: long
}

export class MlDataFrameAnalyticsJobs {
  memory_usage?: MlDataFrameAnalyticsJobsMemory
  _all: MlDataFrameAnalyticsJobsCount
  analysis_counts?: MlDataFrameAnalyticsJobsAnalysis
  stopped?: MlDataFrameAnalyticsJobsCount
}

export class MlDataFrameAnalyticsJobsAnalysis {
  classification?: integer
  outlier_detection?: integer
  regression?: integer
}

export class MlDataFrameAnalyticsJobsMemory {
  peak_usage_bytes: JobStatistics
}

export class MlDataFrameAnalyticsJobsCount {
  count: long
}

export class MlInference {
  ingest_processors: Dictionary<string, MlInferenceIngestProcessor>
  trained_models: MlInferenceTrainedModels
  /**
   * @availability stack since=8.0.0
   * @availability serverless
   */
  deployments?: MlInferenceDeployments
}

export class MlInferenceIngestProcessor {
  num_docs_processed: MlInferenceIngestProcessorCount
  pipelines: MlCounter
  num_failures: MlInferenceIngestProcessorCount
  time_ms: MlInferenceIngestProcessorCount
}

export class MlInferenceTrainedModels {
  estimated_operations?: JobStatistics
  estimated_heap_memory_usage_bytes?: JobStatistics
  count?: MlInferenceTrainedModelsCount
  _all: MlCounter
  /**
   * @availability stack since=8.0.0
   * @availability serverless
   */
  model_size_bytes?: JobStatistics
}

export class MlInferenceDeployments {
  count: integer
  inference_counts: JobStatistics
  model_sizes_bytes: JobStatistics
  time_ms: MlInferenceDeploymentsTimeMs
}

export class MlInferenceDeploymentsTimeMs {
  avg: double
}

export class MlInferenceIngestProcessorCount {
  max: long
  sum: long
  min: long
}

export class MlInferenceTrainedModelsCount {
  total: long
  prepackaged: long
  other: long
  pass_through?: long
  regression?: long
  classification?: long
  ner?: long
  text_embedding?: long
}

export class MlCounter {
  count: long
}

export class Query {
  count?: integer
  failed?: integer
  paging?: integer
  total?: integer
}

export class RealmCache {
  size: long
}

export class RoleMapping {
  enabled: integer
  size: integer
}

export class RuntimeFieldTypes extends Base {
  field_types: RuntimeFieldsType[]
}

export class RuntimeFieldsType {
  chars_max: long
  chars_total: long
  count: long
  doc_max: long
  doc_total: long
  index_count: long
  lang: string[]
  lines_max: long
  lines_total: long
  name: Field
  scriptless_count: long
  shadowed_count: long
  source_max: long
  source_total: long
}

export class SecurityRoles {
  native: SecurityRolesNative
  dls: SecurityRolesDls
  file: SecurityRolesFile
}

export class SecurityRolesNative {
  dls: boolean
  fls: boolean
  size: long
}

export class SecurityRolesDls {
  bit_set_cache: SecurityRolesDlsBitSetCache
}

export class SecurityRolesDlsBitSetCache {
  /** Number of entries in the cache. */
  count: integer
  /** Human-readable amount of memory taken up by the cache. */
  memory?: ByteSize
  /** Memory taken up by the cache in bytes. */
  memory_in_bytes: ulong
  /**
   * Total number of cache hits.
   * @availability stack since=9.2.0
   * @availability serverless
   */
  hits: long
  /**
   * Total number of cache misses.
   * @availability stack since=9.2.0
   * @availability serverless
   */
  misses: long
  /**
   * Total number of cache evictions.
   * @availability stack since=9.2.0
   * @availability serverless
   */
  evictions: long
  /**
   * Total combined time spent in cache for hits in milliseconds.
   * @availability stack since=9.2.0
   * @availability serverless
   */
  hits_time_in_millis: DurationValue<UnitMillis>
  /**
   * Total combined time spent in cache for misses in milliseconds.
   * @availability stack since=9.2.0
   * @availability serverless
   */
  misses_time_in_millis: DurationValue<UnitMillis>
}

export class SecurityRolesFile {
  dls: boolean
  fls: boolean
  size: long
}

export class Alerting extends Base {
  count: Counter
  execution: AlertingExecution
  watch: AlertingInput
}

export class Analytics extends Base {
  stats: AnalyticsStatistics
}

export class Ccr extends Base {
  auto_follow_patterns_count: integer
  follower_indices_count: integer
}

export class DataTiers extends Base {
  data_warm: DataTierPhaseStatistics
  /**
   * @availability stack since=7.13.0
   * @availability serverless
   */
  data_frozen?: DataTierPhaseStatistics
  data_cold: DataTierPhaseStatistics
  data_content: DataTierPhaseStatistics
  data_hot: DataTierPhaseStatistics
}

export class Eql extends Base {
  features: EqlFeatures
  queries: Dictionary<string, Query>
}

export class Esql extends Base {
  /**
   * Per-feature usage counters, keyed by ES|QL source command or language
   * feature (for example `where`, `sort`, `stats`, `lookup_join`). Each value
   * counts how many queries used that feature. Every known feature has an
   * entry; unused features report 0.
   */
  features: Dictionary<string, long>
  /**
   * Query counters keyed by client type, plus an `_all` entry that aggregates
   * every client type. Currently all queries are recorded under `rest`, so
   * `kibana` is always 0; `_all` holds the total.
   */
  queries: Dictionary<string, EsqlQueries>
  /**
   * Per-function usage counters, keyed by ES|QL function name (for example
   * `max`, `coalesce`, `to_long`). Each value counts how many queries used that
   * function. Every registered function has an entry; unused functions report
   * 0.
   */
  functions: Dictionary<string, long>
  /**
   * Per-setting usage counters, keyed by ES|QL query setting name (for example
   * `time_zone`, `unmapped_fields`). Each value counts how many queries
   * supplied that setting, either in the request body or with `SET` in the
   * query. A setting supplied both ways is counted once.
   */
  settings: Dictionary<string, long>
  /**
   * Histogram of query execution times. Each query is counted in exactly one
   * bucket, the one its `took` time falls in.
   */
  took: EsqlTook
  /**
   * Per-setting usage counters broken down by the setting's effective value in
   * each query, whether the query supplied it or used the default. Keyed by
   * ES|QL query setting name. Each value maps a value category to a count.
   */
  resolved_settings: Dictionary<string, Dictionary<string, long>>
  /**
   * Like `settings`, but counts the settings set inside the definitions of the
   * views a query uses. Counted separately from the query's own settings.
   */
  view_settings: Dictionary<string, long>
  /**
   * Like `resolved_settings`, but for the views a query uses: counts the
   * effective value of each setting in the view definitions, whether a view set
   * it or used the default. Counted separately from the query's own settings.
   */
  view_resolved_settings: Dictionary<string, Dictionary<string, long>>
}

export class EsqlQueries {
  /** Number of queries run by this client type. */
  total: long
  /** Number of queries from this client type that failed. */
  failed: long
}

export class EsqlTook {
  /** Queries that took less than 10 milliseconds. */
  lt_10ms: long
  /** Queries that took at least 10 milliseconds and less than 100 milliseconds. */
  lt_100ms: long
  /** Queries that took at least 100 milliseconds and less than 1 second. */
  lt_1s: long
  /** Queries that took at least 1 second and less than 10 seconds. */
  lt_10s: long
  /** Queries that took at least 10 seconds and less than 1 minute. */
  lt_1m: long
  /** Queries that took at least 1 minute and less than 10 minutes. */
  lt_10m: long
  /** Queries that took at least 10 minutes and less than 1 hour. */
  lt_1h: long
  /** Queries that took at least 1 hour and less than 10 hours. */
  lt_10h: long
  /** Queries that took at least 10 hours and less than 1 day. */
  lt_1d: long
  /** Queries that took 1 day or more. */
  gt_1d: long
}

export class Flattened extends Base {
  field_count: integer
}

export class JobUsage {
  count: integer
  created_by: Dictionary<string, long>
  detectors: JobStatistics
  forecasts: MlJobForecasts
  model_size: JobStatistics
}

export class MachineLearning extends Base {
  datafeeds: Dictionary<string, Datafeed>
  /** Job usage statistics. The `_all` entry is always present and gathers statistics for all jobs. */
  jobs: Dictionary<string, JobUsage>
  node_count: integer
  data_frame_analytics_jobs: MlDataFrameAnalyticsJobs
  inference: MlInference
}

export class Monitoring extends Base {
  collection_enabled: boolean
  enabled_exporters: Dictionary<string, long>
}

export class Sql extends Base {
  features: Dictionary<string, integer>
  queries: Dictionary<string, Query>
}

export class Ssl {
  http: FeatureToggle
  transport: FeatureToggle
}

export class WatcherActions {
  actions: Dictionary<Name, WatcherActionTotals>
}

export class WatcherWatch {
  input: Dictionary<Name, Counter>
  condition?: Dictionary<Name, Counter>
  action?: Dictionary<Name, Counter>
  trigger: WatcherWatchTrigger
}

export class WatcherWatchTrigger {
  schedule?: WatcherWatchTriggerSchedule
  _all: Counter
}

export class WatcherActionTotals {
  total: Duration
  total_time_in_ms: DurationValue<UnitMillis>
}

export class Realm extends Base {
  name?: string[]
  order?: long[]
  size?: long[]
  cache?: RealmCache[]
  has_authorization_realms?: boolean[]
  has_default_username_pattern?: boolean[]
  has_truststore?: boolean[]
  is_authentication_delegated?: boolean[]
}

export class SearchableSnapshots extends Base {
  indices_count: integer
  full_copy_indices_count?: integer
  shared_cache_indices_count?: integer
}

export class Security extends Base {
  api_key_service: FeatureToggle
  anonymous: FeatureToggle
  audit: Audit
  fips_140: FeatureToggle
  ipfilter: IpFilter
  realms: Dictionary<string, Realm>
  role_mapping: Dictionary<string, RoleMapping>
  roles: SecurityRoles
  ssl: Ssl
  system_key?: FeatureToggle
  token_service: FeatureToggle
  operator_privileges: Base
}

export class Slm extends Base {
  policy_count?: integer
  policy_stats?: Statistics
}

export class Vector extends Base {
  dense_vector_dims_avg_count: integer
  dense_vector_fields_count: integer
  sparse_vector_fields_count?: integer
}

/**
 * Usage statistics for indices using the `vectordb_document` index mode.
 */
export class VectorDbDocument extends Base {
  /**
   * The number of indices using the `vectordb_document` index mode.
   */
  indices_count: integer
  /**
   * The total number of documents held across all `vectordb_document` indices.
   */
  num_docs: long
}

/**
 * Usage statistics for indices using the `vectordb_columnar` index mode.
 */
export class VectorDbColumnar extends Base {
  /**
   * The number of indices using the `vectordb_columnar` index mode.
   */
  indices_count: integer
  /**
   * The total number of documents held across all `vectordb_columnar` indices.
   */
  num_docs: long
}

export class Watcher extends Base {
  execution: WatcherActions
  watch: WatcherWatch
  count: Counter
}

export class WatcherWatchTriggerSchedule extends Counter {
  cron: Counter
  _all: Counter
}

/**
 * Per-node GPU statistics for vector indexing.
 */
export class GpuNodeStats {
  /** GPU device type (e.g., "NVIDIA L4", "NVIDIA A100"). */
  type: string
  /** GPU memory in bytes. */
  memory_in_bytes: long
  /** Whether GPU vector indexing is enabled on this node. */
  enabled: boolean
  /** Number of GPU index builds performed on this node. */
  index_build_count: long
}

/** Usage of the indices with a given `index.mode`. */
export class IndexModeUsage extends Base {
  /** The number of indices in this index mode. */
  indices_count: long
  /** The number of indices in this index mode that use synthetic `_source`. */
  indices_with_synthetic_source: long
  /** The number of documents in the indices in this index mode. */
  num_docs: long
  /** The size of the indices in this index mode, in bytes. */
  size_in_bytes: long
  /** The number of data streams in this index mode. */
  data_streams_count: long
  /** The number of data streams in this index mode that are managed by index lifecycle management. */
  data_streams_managed_by_ilm?: long
  /** The number of data streams in this index mode that are managed by data stream lifecycle. */
  data_streams_managed_by_dlm: long
  /**
   * The number of data streams in this index mode that are managed by the minimum lifecycle. These are also included in `data_streams_managed_by_dlm`.
   * Not reported when index lifecycle management is unavailable.
   * @availability stack since=9.6.0 stability=stable
   */
  data_streams_managed_by_minimum_lifecycle?: long
}

/**
 * GPU vector indexing usage statistics.
 */
export class GpuVectorIndexing extends Base {
  /** Total GPU index builds across the cluster. */
  index_build_count: long
  /** Count of data nodes with GPU support. */
  nodes_with_gpu: integer
  /** Per-node GPU details including type, memory, enabled status, and build count. */
  nodes: GpuNodeStats[]
}
