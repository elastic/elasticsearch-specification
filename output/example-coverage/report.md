# Example coverage: `output/example-coverage/coverage.json`

Each cell is found/required. "no body" means the operation has no request body, or no 2xx response with a body. "unsupported" means the client doesn't ship the endpoint. Neither is counted.

**Total: 4536/5752 (78.9%)**

| Namespace | Endpoints | Covered |
| --- | --- | --- |
| [_global](#_global) | 47 | 382/465 (82.2%) |
| [async_search](#async_search) | 4 | 35/40 (87.5%) |
| [cat](#cat) | 27 | 207/242 (85.5%) |
| [ccr](#ccr) | 13 | 116/130 (89.2%) |
| [cluster](#cluster) | 16 | 104/155 (67.1%) |
| [connector](#connector) | 29 | 190/261 (72.8%) |
| [dangling_indices](#dangling_indices) | 3 | 24/30 (80.0%) |
| [encryption](#encryption) | 1 | 9/10 (90.0%) |
| [enrich](#enrich) | 5 | 40/50 (80.0%) |
| [eql](#eql) | 4 | 34/40 (85.0%) |
| [esql](#esql) | 16 | 96/156 (61.5%) |
| [features](#features) | 2 | 18/20 (90.0%) |
| [fleet](#fleet) | 3 | 0/25 (0.0%) |
| [graph](#graph) | 1 | 8/10 (80.0%) |
| [ilm](#ilm) | 11 | 97/110 (88.2%) |
| [indices](#indices) | 71 | 565/706 (80.0%) |
| [inference](#inference) | 45 | 318/442 (71.9%) |
| [ingest](#ingest) | 12 | 74/120 (61.7%) |
| [license](#license) | 7 | 62/70 (88.6%) |
| [logstash](#logstash) | 3 | 22/25 (88.0%) |
| [migration](#migration) | 3 | 24/27 (88.9%) |
| [ml](#ml) | 71 | 569/709 (80.3%) |
| [nodes](#nodes) | 7 | 42/70 (60.0%) |
| [project](#project) | 6 | 54/60 (90.0%) |
| [prometheus](#prometheus) | 9 | 16/69 (23.2%) |
| [query_rules](#query_rules) | 8 | 68/80 (85.0%) |
| [rollup](#rollup) | 8 | 71/80 (88.8%) |
| [search_application](#search_application) | 10 | 83/100 (83.0%) |
| [searchable_snapshots](#searchable_snapshots) | 4 | 33/40 (82.5%) |
| [security](#security) | 68 | 559/675 (82.8%) |
| [simulate](#simulate) | 1 | 9/10 (90.0%) |
| [slm](#slm) | 9 | 69/90 (76.7%) |
| [snapshot](#snapshot) | 13 | 110/130 (84.6%) |
| [sql](#sql) | 6 | 48/60 (80.0%) |
| [ssl](#ssl) | 1 | 8/10 (80.0%) |
| [streams](#streams) | 3 | 27/30 (90.0%) |
| [synonyms](#synonyms) | 7 | 61/70 (87.1%) |
| [tasks](#tasks) | 3 | 25/30 (83.3%) |
| [text_structure](#text_structure) | 4 | 34/38 (89.5%) |
| [transform](#transform) | 13 | 107/130 (82.3%) |
| [watcher](#watcher) | 13 | 100/117 (85.5%) |
| [xpack](#xpack) | 2 | 18/20 (90.0%) |

## _global

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `bulk` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cancel_reindex` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `clear_scroll` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `close_point_in_time` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `count` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `create` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `delete_by_query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `delete_by_query_rethrottle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `delete_script` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `exists` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | no body | 8/9 |
| `exists_source` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | no body | 8/9 |
| `explain` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `field_caps` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `get_reindex` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `get_script` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `get_script_context` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `get_script_languages` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `get_source` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `health_report` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `index` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `knn_eval` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 1/1 | 1/1 | 2/8 |
| `list_reindex` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `mget` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `msearch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 1/1 | 0/1 | 7/10 |
| `msearch_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 1/1 | 0/1 | 7/10 |
| `mtermvectors` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `open_point_in_time` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ping` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | no body | 0/9 |
| `put_script` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `rank_eval` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `reindex` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `reindex_rethrottle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `render_search_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `scripts_painless_execute` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `scroll` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `search` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `search_mvt` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `search_shards` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `search_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `terms_enum` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `termvectors` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `update` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `update_by_query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `update_by_query_rethrottle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |

Section total: 382/465

Gaps in _global:

- Missing examples: `bulk` (CLI, Java), `cancel_reindex` (CLI), `clear_scroll` (CLI, Response), `close_point_in_time` (CLI), `count` (CLI), `create` (CLI), `delete` (CLI), `delete_by_query` (CLI), `delete_by_query_rethrottle` (CLI, Response), `delete_script` (CLI, Response), `exists` (CLI), `exists_source` (CLI), `explain` (CLI), `field_caps` (CLI), `get` (CLI), `get_reindex` (CLI), `get_script` (CLI, Response), `get_script_context` (CLI, Response), `get_script_languages` (CLI, Response), `get_source` (CLI, Response), `health_report` (CLI, Response), `index` (CLI), `info` (CLI), `knn_eval` (Python, JavaScript, Ruby, PHP, curl, C#), `list_reindex` (CLI), `mget` (CLI, Response), `msearch` (CLI, Java, Response), `msearch_template` (CLI, Java, Response), `mtermvectors` (CLI, Response), `open_point_in_time` (CLI), `ping` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request), `put_script` (CLI, Response), `rank_eval` (CLI, Response), `reindex` (CLI, Response), `reindex_rethrottle` (CLI), `render_search_template` (CLI, Response), `scripts_painless_execute` (CLI), `scroll` (CLI, Response), `search` (CLI), `search_mvt` (CLI), `search_shards` (CLI), `search_template` (CLI, Response), `terms_enum` (CLI), `termvectors` (CLI), `update` (CLI), `update_by_query` (CLI, Response), `update_by_query_rethrottle` (CLI, Response)
- Unsupported by the client, not counted: `knn_eval` (CLI, Java)

## async_search

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `async_search.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `async_search.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `async_search.status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `async_search.submit` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |

Section total: 35/40

Gaps in async_search:

- Missing examples: `async_search.delete` (CLI, Response), `async_search.get` (CLI), `async_search.status` (CLI), `async_search.submit` (CLI)

## cat

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cat.aliases` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.allocation` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.circuit_breaker` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | unsupported | 1/1 | 1/1 | 7/8 |
| `cat.component_templates` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.count` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.fielddata` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.health` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.help` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | 0/1 | 0/1 | 0/9 |
| `cat.indices` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.master` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.ml_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.ml_datafeeds` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.ml_jobs` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.ml_trained_models` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.nodeattrs` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.nodes` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.pending_tasks` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.plugins` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.recovery` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.repositories` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.segments` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.shards` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.snapshots` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.tasks` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.templates` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.thread_pool` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `cat.transforms` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |

Section total: 207/242

Gaps in cat:

- Missing examples: `cat.aliases` (CLI), `cat.allocation` (CLI), `cat.circuit_breaker` (CLI), `cat.component_templates` (CLI), `cat.count` (CLI), `cat.fielddata` (CLI), `cat.health` (CLI), `cat.help` (Python, JavaScript, Ruby, PHP, curl, CLI, Java, Request, Response), `cat.indices` (CLI), `cat.master` (CLI), `cat.ml_data_frame_analytics` (CLI), `cat.ml_datafeeds` (CLI), `cat.ml_jobs` (CLI), `cat.ml_trained_models` (CLI), `cat.nodeattrs` (CLI), `cat.nodes` (CLI), `cat.pending_tasks` (CLI), `cat.plugins` (CLI), `cat.recovery` (CLI), `cat.repositories` (CLI), `cat.segments` (CLI), `cat.shards` (CLI), `cat.snapshots` (CLI), `cat.tasks` (CLI), `cat.templates` (CLI), `cat.thread_pool` (CLI), `cat.transforms` (CLI)
- Unsupported by the client, not counted: `cat.aliases` (C#), `cat.allocation` (C#), `cat.circuit_breaker` (C#, Java), `cat.component_templates` (C#), `cat.count` (C#), `cat.fielddata` (C#), `cat.health` (C#), `cat.help` (C#), `cat.indices` (C#), `cat.master` (C#), `cat.ml_data_frame_analytics` (C#), `cat.ml_datafeeds` (C#), `cat.ml_jobs` (C#), `cat.ml_trained_models` (C#), `cat.nodeattrs` (C#), `cat.nodes` (C#), `cat.pending_tasks` (C#), `cat.plugins` (C#), `cat.recovery` (C#), `cat.repositories` (C#), `cat.segments` (C#), `cat.shards` (C#), `cat.snapshots` (C#), `cat.tasks` (C#), `cat.templates` (C#), `cat.thread_pool` (C#), `cat.transforms` (C#)

## ccr

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ccr.delete_auto_follow_pattern` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ccr.follow` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 1/1 | 1/1 | 8/10 |
| `ccr.follow_info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ccr.follow_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ccr.forget_follower` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ccr.get_auto_follow_pattern` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ccr.pause_auto_follow_pattern` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ccr.pause_follow` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ccr.put_auto_follow_pattern` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ccr.resume_auto_follow_pattern` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ccr.resume_follow` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ccr.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ccr.unfollow` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |

Section total: 116/130

Gaps in ccr:

- Missing examples: `ccr.delete_auto_follow_pattern` (CLI), `ccr.follow` (CLI, C#), `ccr.follow_info` (CLI), `ccr.follow_stats` (CLI), `ccr.forget_follower` (CLI), `ccr.get_auto_follow_pattern` (CLI), `ccr.pause_auto_follow_pattern` (CLI), `ccr.pause_follow` (CLI), `ccr.put_auto_follow_pattern` (CLI), `ccr.resume_auto_follow_pattern` (CLI), `ccr.resume_follow` (CLI), `ccr.stats` (CLI), `ccr.unfollow` (CLI)

## cluster

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cluster.allocation_explain` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `cluster.delete_component_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `cluster.delete_voting_config_exclusions` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | no body | 0/9 |
| `cluster.exists_component_template` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | no body | 0/9 |
| `cluster.get_component_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `cluster.get_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `cluster.health` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `cluster.info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `cluster.pending_tasks` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `cluster.post_voting_config_exclusions` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | no body | 0/9 |
| `cluster.put_component_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `cluster.put_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `cluster.remote_info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 1/1 | 0/1 | 7/10 |
| `cluster.reroute` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 0/1 | 7/9 |
| `cluster.state` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 0/1 | 7/9 |
| `cluster.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |

Section total: 104/155

Gaps in cluster:

- Missing examples: `cluster.allocation_explain` (CLI), `cluster.delete_component_template` (CLI, Response), `cluster.delete_voting_config_exclusions` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request), `cluster.exists_component_template` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request), `cluster.get_component_template` (CLI), `cluster.get_settings` (CLI, Response), `cluster.health` (CLI), `cluster.info` (CLI, Response), `cluster.pending_tasks` (CLI, Response), `cluster.post_voting_config_exclusions` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request), `cluster.put_component_template` (CLI, Response), `cluster.put_settings` (CLI, Response), `cluster.remote_info` (CLI, C#, Response), `cluster.reroute` (CLI, Response), `cluster.state` (CLI, Response), `cluster.stats` (CLI, Response)
- Unsupported by the client, not counted: `cluster.reroute` (C#), `cluster.state` (C#)

## connector

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `connector.check_in` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `connector.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `connector.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 0/1 | 7/9 |
| `connector.list` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 0/1 | 7/9 |
| `connector.post` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | 0/1 | 0/1 | 0/9 |
| `connector.put` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `connector.sync_job_cancel` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 0/1 | 7/9 |
| `connector.sync_job_check_in` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 0/1 | 7/9 |
| `connector.sync_job_claim` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 0/1 | 7/9 |
| `connector.sync_job_delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `connector.sync_job_error` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 0/1 | 7/9 |
| `connector.sync_job_get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 0/1 | 7/9 |
| `connector.sync_job_list` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 0/1 | 7/9 |
| `connector.sync_job_post` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 0/1 | 7/9 |
| `connector.sync_job_update_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 0/1 | 7/9 |
| `connector.update_active_filtering` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | 0/1 | 0/1 | 0/9 |
| `connector.update_api_key_id` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `connector.update_configuration` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `connector.update_error` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `connector.update_features` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `connector.update_filtering` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `connector.update_filtering_validation` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | 0/1 | 0/1 | 0/9 |
| `connector.update_index_name` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `connector.update_name` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `connector.update_native` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | 0/1 | 0/1 | 0/9 |
| `connector.update_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `connector.update_scheduling` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `connector.update_service_type` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `connector.update_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |

Section total: 190/261

Gaps in connector:

- Missing examples: `connector.check_in` (CLI), `connector.delete` (CLI), `connector.get` (CLI, Response), `connector.list` (CLI, Response), `connector.post` (Python, JavaScript, Ruby, PHP, curl, CLI, Java, Request, Response), `connector.put` (CLI), `connector.sync_job_cancel` (CLI, Response), `connector.sync_job_check_in` (CLI, Response), `connector.sync_job_claim` (CLI, Response), `connector.sync_job_delete` (CLI), `connector.sync_job_error` (CLI, Response), `connector.sync_job_get` (CLI, Response), `connector.sync_job_list` (CLI, Response), `connector.sync_job_post` (CLI, Response), `connector.sync_job_update_stats` (CLI, Response), `connector.update_active_filtering` (Python, JavaScript, Ruby, PHP, curl, CLI, Java, Request, Response), `connector.update_api_key_id` (CLI), `connector.update_configuration` (CLI), `connector.update_error` (CLI), `connector.update_features` (CLI), `connector.update_filtering` (CLI), `connector.update_filtering_validation` (Python, JavaScript, Ruby, PHP, curl, CLI, Java, Request, Response), `connector.update_index_name` (CLI), `connector.update_name` (CLI), `connector.update_native` (Python, JavaScript, Ruby, PHP, curl, CLI, Java, Request, Response), `connector.update_pipeline` (CLI), `connector.update_scheduling` (CLI), `connector.update_service_type` (CLI), `connector.update_status` (CLI)
- Unsupported by the client, not counted: `connector.check_in` (C#), `connector.delete` (C#), `connector.get` (C#), `connector.list` (C#), `connector.post` (C#), `connector.put` (C#), `connector.sync_job_cancel` (C#), `connector.sync_job_check_in` (C#), `connector.sync_job_claim` (C#), `connector.sync_job_delete` (C#), `connector.sync_job_error` (C#), `connector.sync_job_get` (C#), `connector.sync_job_list` (C#), `connector.sync_job_post` (C#), `connector.sync_job_update_stats` (C#), `connector.update_active_filtering` (C#), `connector.update_api_key_id` (C#), `connector.update_configuration` (C#), `connector.update_error` (C#), `connector.update_features` (C#), `connector.update_filtering` (C#), `connector.update_filtering_validation` (C#), `connector.update_index_name` (C#), `connector.update_name` (C#), `connector.update_native` (C#), `connector.update_pipeline` (C#), `connector.update_scheduling` (C#), `connector.update_service_type` (C#), `connector.update_status` (C#)

## dangling_indices

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `dangling_indices.delete_dangling_index` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 1/1 | 0/1 | 7/10 |
| `dangling_indices.import_dangling_index` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 1/1 | 1/1 | 8/10 |
| `dangling_indices.list_dangling_indices` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |

Section total: 24/30

Gaps in dangling_indices:

- Missing examples: `dangling_indices.delete_dangling_index` (CLI, C#, Response), `dangling_indices.import_dangling_index` (CLI, C#), `dangling_indices.list_dangling_indices` (CLI)

## encryption

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `encryption.reset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |

Section total: 9/10

Gaps in encryption:

- Missing examples: `encryption.reset` (CLI)

## enrich

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `enrich.delete_policy` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `enrich.execute_policy` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `enrich.get_policy` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `enrich.put_policy` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `enrich.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |

Section total: 40/50

Gaps in enrich:

- Missing examples: `enrich.delete_policy` (CLI, Response), `enrich.execute_policy` (CLI, Response), `enrich.get_policy` (CLI, Response), `enrich.put_policy` (CLI, Response), `enrich.stats` (CLI, Response)

## eql

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `eql.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `eql.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `eql.get_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `eql.search` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |

Section total: 34/40

Gaps in eql:

- Missing examples: `eql.delete` (CLI, Response), `eql.get` (CLI, Response), `eql.get_status` (CLI), `eql.search` (CLI)

## esql

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `esql.async_query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | unsupported | 1/1 | 0/1 | 7/9 |
| `esql.async_query_delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | unsupported | 1/1 | 0/1 | 7/9 |
| `esql.async_query_get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | unsupported | 1/1 | 0/1 | 7/9 |
| `esql.async_query_stop` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | unsupported | 1/1 | 0/1 | 7/9 |
| `esql.delete_data_source` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `esql.delete_dataset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `esql.delete_view` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/1 | 2/10 |
| `esql.get_data_source` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `esql.get_dataset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `esql.get_query` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `esql.get_view` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/1 | 2/10 |
| `esql.list_queries` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `esql.put_data_source` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `esql.put_dataset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `esql.put_view` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/1 | 2/10 |
| `esql.query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |

Section total: 96/156

Gaps in esql:

- Missing examples: `esql.async_query` (CLI, Response), `esql.async_query_delete` (CLI, Response), `esql.async_query_get` (CLI, Response), `esql.async_query_stop` (CLI, Response), `esql.delete_data_source` (CLI), `esql.delete_dataset` (CLI), `esql.delete_view` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java), `esql.get_data_source` (CLI), `esql.get_dataset` (CLI), `esql.get_query` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request, Response), `esql.get_view` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java), `esql.list_queries` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request, Response), `esql.put_data_source` (CLI), `esql.put_dataset` (CLI), `esql.put_view` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java), `esql.query` (CLI, Response)
- Unsupported by the client, not counted: `esql.async_query` (Java), `esql.async_query_delete` (Java), `esql.async_query_get` (Java), `esql.async_query_stop` (Java)

## features

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `features.get_features` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `features.reset_features` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |

Section total: 18/20

Gaps in features:

- Missing examples: `features.get_features` (CLI), `features.reset_features` (CLI)

## fleet

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `fleet.global_checkpoints` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | unsupported | 0/1 | 0/1 | 0/8 |
| `fleet.msearch` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | unsupported | 0/1 | 0/1 | 0/8 |
| `fleet.search` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | 0/1 | 0/1 | 0/9 |

Section total: 0/25

Gaps in fleet:

- Missing examples: `fleet.global_checkpoints` (Python, JavaScript, Ruby, PHP, curl, CLI, Request, Response), `fleet.msearch` (Python, JavaScript, Ruby, PHP, curl, CLI, Request, Response), `fleet.search` (Python, JavaScript, Ruby, PHP, curl, CLI, Java, Request, Response)
- Unsupported by the client, not counted: `fleet.global_checkpoints` (C#, Java), `fleet.msearch` (C#, Java), `fleet.search` (C#)

## graph

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `graph.explore` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |

Section total: 8/10

Gaps in graph:

- Missing examples: `graph.explore` (CLI, Response)

## ilm

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ilm.delete_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ilm.explain_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 1/1 | 1/1 | 8/10 |
| `ilm.get_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ilm.get_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ilm.migrate_to_data_tiers` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ilm.move_to_step` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ilm.put_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ilm.remove_policy` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ilm.retry` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ilm.start` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ilm.stop` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |

Section total: 97/110

Gaps in ilm:

- Missing examples: `ilm.delete_lifecycle` (CLI), `ilm.explain_lifecycle` (CLI, C#), `ilm.get_lifecycle` (CLI), `ilm.get_status` (CLI), `ilm.migrate_to_data_tiers` (CLI), `ilm.move_to_step` (CLI), `ilm.put_lifecycle` (CLI), `ilm.remove_policy` (CLI), `ilm.retry` (CLI, Response), `ilm.start` (CLI), `ilm.stop` (CLI)

## indices

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `indices.add_block` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 1/1 | 1/1 | 8/10 |
| `indices.analyze` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.cancel_migrate_reindex` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.clear_cache` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.clone` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.close` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.create` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.create_data_stream` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.create_from` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.data_streams_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.delete_alias` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.delete_data_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.delete_data_stream` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.delete_data_stream_options` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/10 |
| `indices.delete_index_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.delete_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.disk_usage` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.downsample` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.exists` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | no body | 8/9 |
| `indices.exists_alias` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | no body | 8/9 |
| `indices.exists_index_template` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | no body | 0/9 |
| `indices.exists_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | no body | 8/9 |
| `indices.explain_data_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.field_usage_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.flush` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.forcemerge` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.get_alias` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.get_data_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.get_data_lifecycle_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.get_data_stream` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.get_data_stream_mappings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.get_data_stream_options` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `indices.get_data_stream_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.get_field_mapping` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.get_index_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.get_mapping` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.get_migrate_reindex_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.get_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.get_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.migrate_reindex` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.migrate_to_data_stream` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.modify_data_stream` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.open` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.promote_data_stream` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.put_alias` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.put_data_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.put_data_stream_mappings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.put_data_stream_options` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `indices.put_data_stream_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.put_index_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.put_mapping` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.put_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.put_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.recovery` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.refresh` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.reload_search_analyzers` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.remove_block` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.resolve_cluster` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.resolve_index` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.rollover` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.segments` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.shard_stores` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.shrink` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.simulate_index_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 1/1 | 1/1 | 8/10 |
| `indices.simulate_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.split` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `indices.update_aliases` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `indices.validate_query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |

Section total: 565/706

Gaps in indices:

- Missing examples: `indices.add_block` (CLI, C#), `indices.analyze` (CLI), `indices.cancel_migrate_reindex` (CLI, Response), `indices.clear_cache` (CLI, Response), `indices.clone` (CLI, Response), `indices.close` (CLI), `indices.create` (CLI, Response), `indices.create_data_stream` (CLI, Response), `indices.create_from` (CLI, Response), `indices.data_streams_stats` (CLI), `indices.delete` (CLI, Response), `indices.delete_alias` (CLI, Response), `indices.delete_data_lifecycle` (CLI), `indices.delete_data_stream` (CLI, Response), `indices.delete_data_stream_options` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request), `indices.delete_index_template` (CLI, Response), `indices.delete_template` (CLI, Response), `indices.disk_usage` (CLI), `indices.downsample` (CLI, Response), `indices.exists` (CLI), `indices.exists_alias` (CLI), `indices.exists_index_template` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request), `indices.exists_template` (CLI), `indices.explain_data_lifecycle` (CLI), `indices.field_usage_stats` (CLI), `indices.flush` (CLI, Response), `indices.forcemerge` (CLI, Response), `indices.get` (CLI, Response), `indices.get_alias` (CLI, Response), `indices.get_data_lifecycle` (CLI), `indices.get_data_lifecycle_stats` (CLI), `indices.get_data_stream` (CLI), `indices.get_data_stream_mappings` (CLI), `indices.get_data_stream_options` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request, Response), `indices.get_data_stream_settings` (CLI), `indices.get_field_mapping` (CLI), `indices.get_index_template` (CLI), `indices.get_mapping` (CLI, Response), `indices.get_migrate_reindex_status` (CLI, Response), `indices.get_settings` (CLI, Response), `indices.get_template` (CLI, Response), `indices.migrate_reindex` (CLI, Response), `indices.migrate_to_data_stream` (CLI, Response), `indices.modify_data_stream` (CLI, Response), `indices.open` (CLI), `indices.promote_data_stream` (CLI, Response), `indices.put_alias` (CLI, Response), `indices.put_data_lifecycle` (CLI), `indices.put_data_stream_mappings` (CLI), `indices.put_data_stream_options` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request, Response), `indices.put_data_stream_settings` (CLI), `indices.put_index_template` (CLI, Response), `indices.put_mapping` (CLI, Response), `indices.put_settings` (CLI, Response), `indices.put_template` (CLI, Response), `indices.recovery` (CLI), `indices.refresh` (CLI, Response), `indices.reload_search_analyzers` (CLI), `indices.remove_block` (CLI), `indices.resolve_cluster` (CLI), `indices.resolve_index` (CLI), `indices.rollover` (CLI), `indices.segments` (CLI), `indices.shard_stores` (CLI), `indices.shrink` (CLI, Response), `indices.simulate_index_template` (CLI, C#), `indices.simulate_template` (CLI), `indices.split` (CLI, Response), `indices.stats` (CLI, Response), `indices.update_aliases` (CLI), `indices.validate_query` (CLI, Response)

## inference

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `inference.chat_completion` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | unsupported | unsupported | 1/1 | 1/1 | 2/7 |
| `inference.chat_completion_streaming` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 9/9 |
| `inference.chat_completion_unified` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `inference.completion` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `inference.decision` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 1/1 | 1/1 | 2/8 |
| `inference.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.delete_region_policy` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/10 |
| `inference.document_extraction` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 1/1 | 1/1 | 2/8 |
| `inference.embedding` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `inference.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.get_region_policy` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/10 |
| `inference.inference` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `inference.put` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.put_ai21` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.put_alibabacloud` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.put_amazonbedrock` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.put_amazonsagemaker` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.put_anthropic` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.put_azureaistudio` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.put_azureopenai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `inference.put_cohere` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.put_contextualai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.put_custom` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.put_deepseek` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `inference.put_elasticsearch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `inference.put_elser` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `inference.put_fireworksai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `inference.put_googleaistudio` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.put_googlevertexai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.put_groq` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.put_hugging_face` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.put_jinaai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `inference.put_llama` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.put_mistral` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.put_nvidia` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `inference.put_openai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.put_openshift_ai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `inference.put_region_policy` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `inference.put_voyageai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.put_watsonx` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.rerank` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `inference.sparse_embedding` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `inference.stream_completion` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `inference.text_embedding` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `inference.update` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |

Section total: 318/442

Gaps in inference:

- Missing examples: `inference.chat_completion` (Python, JavaScript, Ruby, PHP, curl), `inference.chat_completion_unified` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request, Response), `inference.completion` (CLI), `inference.decision` (Python, JavaScript, Ruby, PHP, curl, C#), `inference.delete` (CLI, Response), `inference.delete_region_policy` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request), `inference.document_extraction` (Python, JavaScript, Ruby, PHP, curl, C#), `inference.embedding` (CLI), `inference.get` (CLI, Response), `inference.get_region_policy` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request), `inference.inference` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request, Response), `inference.put` (CLI, Response), `inference.put_ai21` (CLI, Response), `inference.put_alibabacloud` (CLI, Response), `inference.put_amazonbedrock` (CLI, Response), `inference.put_amazonsagemaker` (CLI, Response), `inference.put_anthropic` (CLI, Response), `inference.put_azureaistudio` (CLI, Response), `inference.put_azureopenai` (CLI), `inference.put_cohere` (CLI, Response), `inference.put_contextualai` (CLI, Response), `inference.put_custom` (CLI, Response), `inference.put_deepseek` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request, Response), `inference.put_elasticsearch` (CLI), `inference.put_elser` (CLI), `inference.put_fireworksai` (CLI), `inference.put_googleaistudio` (CLI, Response), `inference.put_googlevertexai` (CLI, Response), `inference.put_groq` (CLI, Response), `inference.put_hugging_face` (CLI, Response), `inference.put_jinaai` (CLI), `inference.put_llama` (CLI, Response), `inference.put_mistral` (CLI, Response), `inference.put_nvidia` (CLI), `inference.put_openai` (CLI, Response), `inference.put_openshift_ai` (CLI), `inference.put_region_policy` (CLI), `inference.put_voyageai` (CLI, Response), `inference.put_watsonx` (CLI, Response), `inference.rerank` (CLI), `inference.sparse_embedding` (CLI), `inference.stream_completion` (CLI, Response), `inference.text_embedding` (CLI), `inference.update` (CLI, Response)
- Unsupported by the client, not counted: `inference.chat_completion` (CLI, C#, Java), `inference.chat_completion_streaming` (CLI), `inference.decision` (CLI, Java), `inference.document_extraction` (CLI, Java)

## ingest

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ingest.delete_geoip_database` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `ingest.delete_ip_location_database` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ingest.delete_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ingest.geo_ip_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ingest.get_geoip_database` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `ingest.get_ip_location_database` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ingest.get_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ingest.processor_grok` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ingest.put_geoip_database` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `ingest.put_ip_location_database` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ingest.put_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ingest.simulate` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |

Section total: 74/120

Gaps in ingest:

- Missing examples: `ingest.delete_geoip_database` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request, Response), `ingest.delete_ip_location_database` (CLI, Response), `ingest.delete_pipeline` (CLI, Response), `ingest.geo_ip_stats` (CLI, Response), `ingest.get_geoip_database` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request, Response), `ingest.get_ip_location_database` (CLI, Response), `ingest.get_pipeline` (CLI), `ingest.processor_grok` (CLI, Response), `ingest.put_geoip_database` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request, Response), `ingest.put_ip_location_database` (CLI, Response), `ingest.put_pipeline` (CLI, Response), `ingest.simulate` (CLI)

## license

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `license.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `license.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `license.get_basic_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `license.get_trial_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `license.post` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `license.post_start_basic` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `license.post_start_trial` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |

Section total: 62/70

Gaps in license:

- Missing examples: `license.delete` (CLI, Response), `license.get` (CLI), `license.get_basic_status` (CLI), `license.get_trial_status` (CLI), `license.post` (CLI), `license.post_start_basic` (CLI), `license.post_start_trial` (CLI)

## logstash

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `logstash.delete_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | no body | 7/8 |
| `logstash.get_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `logstash.put_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | no body | 7/8 |

Section total: 22/25

Gaps in logstash:

- Missing examples: `logstash.delete_pipeline` (CLI), `logstash.get_pipeline` (CLI), `logstash.put_pipeline` (CLI)
- Unsupported by the client, not counted: `logstash.delete_pipeline` (C#), `logstash.get_pipeline` (C#), `logstash.put_pipeline` (C#)

## migration

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `migration.deprecations` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `migration.get_feature_upgrade_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `migration.post_feature_upgrade` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |

Section total: 24/27

Gaps in migration:

- Missing examples: `migration.deprecations` (CLI), `migration.get_feature_upgrade_status` (CLI), `migration.post_feature_upgrade` (CLI)
- Unsupported by the client, not counted: `migration.deprecations` (C#), `migration.get_feature_upgrade_status` (C#), `migration.post_feature_upgrade` (C#)

## ml

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ml.clear_trained_model_deployment_cache` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ml.close_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ml.delete_calendar` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ml.delete_calendar_event` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ml.delete_calendar_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ml.delete_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ml.delete_datafeed` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ml.delete_expired_data` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ml.delete_filter` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ml.delete_forecast` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ml.delete_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ml.delete_model_snapshot` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ml.delete_trained_model` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ml.delete_trained_model_alias` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ml.estimate_model_memory` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ml.evaluate_data_frame` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ml.explain_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ml.flush_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.forecast` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.get_buckets` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.get_calendar_events` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.get_calendars` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.get_categories` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.get_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.get_data_frame_analytics_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.get_datafeed_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.get_datafeeds` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.get_filters` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.get_influencers` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.get_job_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.get_jobs` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.get_memory_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.get_model_snapshot_upgrade_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.get_model_snapshots` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.get_overall_buckets` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.get_records` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.get_trained_models` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.get_trained_models_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.infer_trained_model` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.open_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ml.post_calendar_events` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.post_data` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | 0/1 | 0/1 | 0/9 |
| `ml.preview_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.preview_datafeed` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 1/1 | 0/1 | 7/10 |
| `ml.put_calendar` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.put_calendar_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.put_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.put_datafeed` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.put_filter` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.put_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `ml.put_trained_model` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `ml.put_trained_model_alias` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.put_trained_model_definition_part` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.put_trained_model_vocabulary` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.reset_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.revert_model_snapshot` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.set_upgrade_mode` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.start_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.start_datafeed` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.start_trained_model_deployment` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.stop_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.stop_datafeed` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.stop_trained_model_deployment` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.update_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.update_datafeed` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.update_filter` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.update_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 1/1 | 0/1 | 7/10 |
| `ml.update_model_snapshot` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.update_trained_model_deployment` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `ml.upgrade_job_snapshot` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |

Section total: 569/709

Gaps in ml:

- Missing examples: `ml.clear_trained_model_deployment_cache` (CLI), `ml.close_job` (CLI), `ml.delete_calendar` (CLI), `ml.delete_calendar_event` (CLI), `ml.delete_calendar_job` (CLI), `ml.delete_data_frame_analytics` (CLI), `ml.delete_datafeed` (CLI), `ml.delete_expired_data` (CLI), `ml.delete_filter` (CLI), `ml.delete_forecast` (CLI), `ml.delete_job` (CLI), `ml.delete_model_snapshot` (CLI), `ml.delete_trained_model` (CLI), `ml.delete_trained_model_alias` (CLI), `ml.estimate_model_memory` (CLI), `ml.evaluate_data_frame` (CLI), `ml.explain_data_frame_analytics` (CLI), `ml.flush_job` (CLI, Response), `ml.forecast` (CLI, Response), `ml.get_buckets` (CLI, Response), `ml.get_calendar_events` (CLI, Response), `ml.get_calendars` (CLI, Response), `ml.get_categories` (CLI, Response), `ml.get_data_frame_analytics` (CLI, Response), `ml.get_data_frame_analytics_stats` (CLI, Response), `ml.get_datafeed_stats` (CLI, Response), `ml.get_datafeeds` (CLI, Response), `ml.get_filters` (CLI, Response), `ml.get_influencers` (CLI, Response), `ml.get_job_stats` (CLI, Response), `ml.get_jobs` (CLI, Response), `ml.get_memory_stats` (CLI, Response), `ml.get_model_snapshot_upgrade_stats` (CLI, Response), `ml.get_model_snapshots` (CLI, Response), `ml.get_overall_buckets` (CLI, Response), `ml.get_records` (CLI, Response), `ml.get_trained_models` (CLI, Response), `ml.get_trained_models_stats` (CLI, Response), `ml.infer_trained_model` (CLI, Response), `ml.info` (CLI, Response), `ml.open_job` (CLI), `ml.post_calendar_events` (CLI, Response), `ml.post_data` (Python, JavaScript, Ruby, PHP, curl, CLI, Java, Request, Response), `ml.preview_data_frame_analytics` (CLI, Response), `ml.preview_datafeed` (CLI, C#, Response), `ml.put_calendar` (CLI, Response), `ml.put_calendar_job` (CLI, Response), `ml.put_data_frame_analytics` (CLI, Response), `ml.put_datafeed` (CLI, Response), `ml.put_filter` (CLI, Response), `ml.put_job` (CLI), `ml.put_trained_model` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request, Response), `ml.put_trained_model_alias` (CLI, Response), `ml.put_trained_model_definition_part` (CLI, Response), `ml.put_trained_model_vocabulary` (CLI, Response), `ml.reset_job` (CLI, Response), `ml.revert_model_snapshot` (CLI, Response), `ml.set_upgrade_mode` (CLI, Response), `ml.start_data_frame_analytics` (CLI, Response), `ml.start_datafeed` (CLI, Response), `ml.start_trained_model_deployment` (CLI, Response), `ml.stop_data_frame_analytics` (CLI, Response), `ml.stop_datafeed` (CLI, Response), `ml.stop_trained_model_deployment` (CLI, Response), `ml.update_data_frame_analytics` (CLI, Response), `ml.update_datafeed` (CLI, Response), `ml.update_filter` (CLI, Response), `ml.update_job` (CLI, C#, Response), `ml.update_model_snapshot` (CLI, Response), `ml.update_trained_model_deployment` (CLI, Response), `ml.upgrade_job_snapshot` (CLI, Response)
- Unsupported by the client, not counted: `ml.post_data` (C#)

## nodes

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `nodes.clear_repositories_metering_archive` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `nodes.get_repositories_metering_info` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `nodes.hot_threads` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `nodes.info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `nodes.reload_secure_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `nodes.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `nodes.usage` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |

Section total: 42/70

Gaps in nodes:

- Missing examples: `nodes.clear_repositories_metering_archive` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request, Response), `nodes.get_repositories_metering_info` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request, Response), `nodes.hot_threads` (CLI, Response), `nodes.info` (CLI), `nodes.reload_secure_settings` (CLI), `nodes.stats` (CLI, Response), `nodes.usage` (CLI, Response)

## project

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `project.create_many_routing` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `project.create_routing` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `project.delete_routing` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `project.get_many_routing` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `project.get_routing` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `project.tags` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |

Section total: 54/60

Gaps in project:

- Missing examples: `project.create_many_routing` (CLI), `project.create_routing` (CLI), `project.delete_routing` (CLI), `project.get_many_routing` (CLI), `project.get_routing` (CLI), `project.tags` (CLI)

## prometheus

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `prometheus.label_values` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 1/1 | 1/1 | 2/8 |
| `prometheus.labels` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 1/1 | 1/1 | 2/8 |
| `prometheus.metadata` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 1/1 | 1/1 | 2/8 |
| `prometheus.query` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 1/1 | 1/1 | 2/8 |
| `prometheus.query_exemplars` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | unsupported | unsupported | 1/1 | 1/1 | 2/7 |
| `prometheus.query_range` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 1/1 | 1/1 | 2/8 |
| `prometheus.remote_write` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | unsupported | unsupported | 0/1 | no body | 0/6 |
| `prometheus.series` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 1/1 | 1/1 | 2/8 |
| `prometheus.status_buildinfo` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 1/1 | 1/1 | 2/8 |

Section total: 16/69

Gaps in prometheus:

- Missing examples: `prometheus.label_values` (Python, JavaScript, Ruby, PHP, curl, C#), `prometheus.labels` (Python, JavaScript, Ruby, PHP, curl, C#), `prometheus.metadata` (Python, JavaScript, Ruby, PHP, curl, C#), `prometheus.query` (Python, JavaScript, Ruby, PHP, curl, C#), `prometheus.query_exemplars` (Python, JavaScript, Ruby, PHP, curl), `prometheus.query_range` (Python, JavaScript, Ruby, PHP, curl, C#), `prometheus.remote_write` (Python, JavaScript, Ruby, PHP, curl, Request), `prometheus.series` (Python, JavaScript, Ruby, PHP, curl, C#), `prometheus.status_buildinfo` (Python, JavaScript, Ruby, PHP, curl, C#)
- Unsupported by the client, not counted: `prometheus.label_values` (CLI, Java), `prometheus.labels` (CLI, Java), `prometheus.metadata` (CLI, Java), `prometheus.query` (CLI, Java), `prometheus.query_exemplars` (CLI, C#, Java), `prometheus.query_range` (CLI, Java), `prometheus.remote_write` (CLI, C#, Java), `prometheus.series` (CLI, Java), `prometheus.status_buildinfo` (CLI, Java)

## query_rules

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `query_rules.delete_rule` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `query_rules.delete_ruleset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `query_rules.get_rule` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `query_rules.get_ruleset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `query_rules.list_rulesets` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `query_rules.put_rule` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `query_rules.put_ruleset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `query_rules.test` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |

Section total: 68/80

Gaps in query_rules:

- Missing examples: `query_rules.delete_rule` (CLI, Response), `query_rules.delete_ruleset` (CLI, Response), `query_rules.get_rule` (CLI), `query_rules.get_ruleset` (CLI), `query_rules.list_rulesets` (CLI), `query_rules.put_rule` (CLI, Response), `query_rules.put_ruleset` (CLI, Response), `query_rules.test` (CLI)

## rollup

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `rollup.delete_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `rollup.get_jobs` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `rollup.get_rollup_caps` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `rollup.get_rollup_index_caps` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `rollup.put_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `rollup.rollup_search` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `rollup.start_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `rollup.stop_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |

Section total: 71/80

Gaps in rollup:

- Missing examples: `rollup.delete_job` (CLI), `rollup.get_jobs` (CLI), `rollup.get_rollup_caps` (CLI), `rollup.get_rollup_index_caps` (CLI), `rollup.put_job` (CLI), `rollup.rollup_search` (CLI), `rollup.start_job` (CLI), `rollup.stop_job` (CLI, Response)

## search_application

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `search_application.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `search_application.delete_behavioral_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `search_application.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `search_application.get_behavioral_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `search_application.list` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `search_application.post_behavioral_analytics_event` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `search_application.put` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 1/1 | 0/1 | 7/10 |
| `search_application.put_behavioral_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `search_application.render_query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `search_application.search` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |

Section total: 83/100

Gaps in search_application:

- Missing examples: `search_application.delete` (CLI, Response), `search_application.delete_behavioral_analytics` (CLI, Response), `search_application.get` (CLI), `search_application.get_behavioral_analytics` (CLI), `search_application.list` (CLI), `search_application.post_behavioral_analytics_event` (CLI, Response), `search_application.put` (CLI, C#, Response), `search_application.put_behavioral_analytics` (CLI, Response), `search_application.render_query` (CLI), `search_application.search` (CLI, Response)

## searchable_snapshots

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `searchable_snapshots.cache_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `searchable_snapshots.clear_cache` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `searchable_snapshots.mount` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `searchable_snapshots.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |

Section total: 33/40

Gaps in searchable_snapshots:

- Missing examples: `searchable_snapshots.cache_stats` (CLI), `searchable_snapshots.clear_cache` (CLI, Response), `searchable_snapshots.mount` (CLI, Response), `searchable_snapshots.stats` (CLI, Response)

## security

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `security.activate_user_profile` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.authenticate` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.bulk_delete_role` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.bulk_put_role` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.bulk_update_api_keys` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.change_password` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `security.clear_api_key_cache` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `security.clear_cached_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `security.clear_cached_realms` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `security.clear_cached_roles` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `security.clear_cached_service_tokens` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `security.clone_api_key` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `security.create_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.create_cross_cluster_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.create_service_token` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.delegate_pki` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.delete_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.delete_role` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.delete_role_mapping` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.delete_service_token` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.delete_user` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.delete_user_managed_service_account` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 1/1 | 1/1 | 2/8 |
| `security.disable_user` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `security.disable_user_profile` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `security.enable_user` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `security.enable_user_profile` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `security.enroll_kibana` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.enroll_node` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/10 |
| `security.get_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.get_builtin_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.get_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.get_role` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.get_role_mapping` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.get_service_accounts` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.get_service_credentials` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.get_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `security.get_stats` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/10 |
| `security.get_token` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.get_user` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.get_user_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.get_user_profile` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.grant_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `security.has_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.has_privileges_user_profile` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.invalidate_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.invalidate_token` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.oidc_authenticate` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.oidc_logout` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.oidc_prepare_authentication` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.put_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.put_role` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.put_role_mapping` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.put_user` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.put_user_managed_service_account` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 1/1 | 1/1 | 2/8 |
| `security.query_api_keys` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.query_role` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.query_user` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.saml_authenticate` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.saml_complete_logout` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | no body | 8/9 |
| `security.saml_invalidate` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.saml_logout` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.saml_prepare_authentication` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.saml_service_provider_metadata` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.suggest_user_profiles` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.update_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.update_cross_cluster_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `security.update_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `security.update_user_profile_data` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |

Section total: 559/675

Gaps in security:

- Missing examples: `security.activate_user_profile` (CLI), `security.authenticate` (CLI), `security.bulk_delete_role` (CLI), `security.bulk_put_role` (CLI), `security.bulk_update_api_keys` (CLI), `security.change_password` (CLI, Response), `security.clear_api_key_cache` (CLI, Response), `security.clear_cached_privileges` (CLI, Response), `security.clear_cached_realms` (CLI, Response), `security.clear_cached_roles` (CLI, Response), `security.clear_cached_service_tokens` (CLI, Response), `security.clone_api_key` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request, Response), `security.create_api_key` (CLI), `security.create_cross_cluster_api_key` (CLI), `security.create_service_token` (CLI), `security.delegate_pki` (CLI), `security.delete_privileges` (CLI), `security.delete_role` (CLI), `security.delete_role_mapping` (CLI), `security.delete_service_token` (CLI), `security.delete_user` (CLI), `security.delete_user_managed_service_account` (Python, JavaScript, Ruby, PHP, curl, C#), `security.disable_user` (CLI, Response), `security.disable_user_profile` (CLI, Response), `security.enable_user` (CLI, Response), `security.enable_user_profile` (CLI, Response), `security.enroll_kibana` (CLI), `security.enroll_node` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request), `security.get_api_key` (CLI), `security.get_builtin_privileges` (CLI), `security.get_privileges` (CLI), `security.get_role` (CLI), `security.get_role_mapping` (CLI), `security.get_service_accounts` (CLI), `security.get_service_credentials` (CLI), `security.get_settings` (CLI, Response), `security.get_stats` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request), `security.get_token` (CLI), `security.get_user` (CLI), `security.get_user_privileges` (CLI), `security.get_user_profile` (CLI), `security.grant_api_key` (CLI, Response), `security.has_privileges` (CLI), `security.has_privileges_user_profile` (CLI), `security.invalidate_api_key` (CLI), `security.invalidate_token` (CLI), `security.oidc_authenticate` (CLI), `security.oidc_logout` (CLI), `security.oidc_prepare_authentication` (CLI), `security.put_privileges` (CLI), `security.put_role` (CLI), `security.put_role_mapping` (CLI), `security.put_user` (CLI), `security.put_user_managed_service_account` (Python, JavaScript, Ruby, PHP, curl, C#), `security.query_api_keys` (CLI), `security.query_role` (CLI), `security.query_user` (CLI), `security.saml_authenticate` (CLI), `security.saml_complete_logout` (CLI), `security.saml_invalidate` (CLI), `security.saml_logout` (CLI), `security.saml_prepare_authentication` (CLI), `security.saml_service_provider_metadata` (CLI), `security.suggest_user_profiles` (CLI), `security.update_api_key` (CLI), `security.update_cross_cluster_api_key` (CLI), `security.update_settings` (CLI, Response), `security.update_user_profile_data` (CLI)
- Unsupported by the client, not counted: `security.delete_user_managed_service_account` (CLI, Java), `security.put_user_managed_service_account` (CLI, Java)

## simulate

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `simulate.ingest` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |

Section total: 9/10

Gaps in simulate:

- Missing examples: `simulate.ingest` (CLI)

## slm

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `slm.delete_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `slm.execute_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `slm.execute_retention` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `slm.get_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `slm.get_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `slm.get_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `slm.put_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `slm.start` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `slm.stop` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |

Section total: 69/90

Gaps in slm:

- Missing examples: `slm.delete_lifecycle` (CLI, Response), `slm.execute_lifecycle` (CLI), `slm.execute_retention` (CLI, Response), `slm.get_lifecycle` (CLI), `slm.get_stats` (CLI), `slm.get_status` (CLI), `slm.put_lifecycle` (CLI, Response), `slm.start` (CLI), `slm.stop` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request, Response)

## snapshot

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `snapshot.cleanup_repository` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `snapshot.clone` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `snapshot.create` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `snapshot.create_repository` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `snapshot.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `snapshot.delete_repository` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `snapshot.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `snapshot.get_repository` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `snapshot.repository_analyze` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `snapshot.repository_verify_integrity` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `snapshot.restore` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `snapshot.status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `snapshot.verify_repository` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |

Section total: 110/130

Gaps in snapshot:

- Missing examples: `snapshot.cleanup_repository` (CLI), `snapshot.clone` (CLI, Response), `snapshot.create` (CLI), `snapshot.create_repository` (CLI, Response), `snapshot.delete` (CLI), `snapshot.delete_repository` (CLI, Response), `snapshot.get` (CLI), `snapshot.get_repository` (CLI), `snapshot.repository_analyze` (CLI, Response), `snapshot.repository_verify_integrity` (CLI, Response), `snapshot.restore` (CLI, Response), `snapshot.status` (CLI), `snapshot.verify_repository` (CLI, Response)

## sql

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `sql.clear_cursor` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `sql.delete_async` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `sql.get_async` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `sql.get_async_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `sql.query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `sql.translate` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |

Section total: 48/60

Gaps in sql:

- Missing examples: `sql.clear_cursor` (CLI, Response), `sql.delete_async` (CLI, Response), `sql.get_async` (CLI, Response), `sql.get_async_status` (CLI, Response), `sql.query` (CLI, Response), `sql.translate` (CLI, Response)

## ssl

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ssl.certificates` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 1/1 | 1/1 | 8/10 |

Section total: 8/10

Gaps in ssl:

- Missing examples: `ssl.certificates` (CLI, C#)

## streams

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `streams.logs_disable` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `streams.logs_enable` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `streams.status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |

Section total: 27/30

Gaps in streams:

- Missing examples: `streams.logs_disable` (CLI), `streams.logs_enable` (CLI), `streams.status` (CLI)

## synonyms

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `synonyms.delete_synonym` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `synonyms.delete_synonym_rule` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `synonyms.get_synonym` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `synonyms.get_synonym_rule` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `synonyms.get_synonyms_sets` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `synonyms.put_synonym` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `synonyms.put_synonym_rule` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |

Section total: 61/70

Gaps in synonyms:

- Missing examples: `synonyms.delete_synonym` (CLI, Response), `synonyms.delete_synonym_rule` (CLI), `synonyms.get_synonym` (CLI), `synonyms.get_synonym_rule` (CLI), `synonyms.get_synonyms_sets` (CLI), `synonyms.put_synonym` (CLI, Response), `synonyms.put_synonym_rule` (CLI)

## tasks

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `tasks.cancel` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 1/1 | 0/1 | 7/10 |
| `tasks.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `tasks.list` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |

Section total: 25/30

Gaps in tasks:

- Missing examples: `tasks.cancel` (CLI, C#, Response), `tasks.get` (CLI), `tasks.list` (CLI)

## text_structure

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `text_structure.find_field_structure` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `text_structure.find_message_structure` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `text_structure.find_structure` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | unsupported | 1/1 | 1/1 | 7/8 |
| `text_structure.test_grok_pattern` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |

Section total: 34/38

Gaps in text_structure:

- Missing examples: `text_structure.find_field_structure` (CLI), `text_structure.find_message_structure` (CLI), `text_structure.find_structure` (CLI), `text_structure.test_grok_pattern` (CLI)
- Unsupported by the client, not counted: `text_structure.find_structure` (C#, Java)

## transform

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `transform.delete_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `transform.get_node_stats` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `transform.get_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `transform.get_transform_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `transform.preview_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `transform.put_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `transform.reset_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `transform.schedule_now_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `transform.set_upgrade_mode` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 8/10 |
| `transform.start_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `transform.stop_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `transform.update_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `transform.upgrade_transforms` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |

Section total: 107/130

Gaps in transform:

- Missing examples: `transform.delete_transform` (CLI), `transform.get_node_stats` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Request, Response), `transform.get_transform` (CLI), `transform.get_transform_stats` (CLI), `transform.preview_transform` (CLI), `transform.put_transform` (CLI), `transform.reset_transform` (CLI), `transform.schedule_now_transform` (CLI), `transform.set_upgrade_mode` (CLI, Response), `transform.start_transform` (CLI), `transform.stop_transform` (CLI), `transform.update_transform` (CLI), `transform.upgrade_transforms` (CLI)

## watcher

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `watcher.ack_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `watcher.activate_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 0/1 | 7/9 |
| `watcher.deactivate_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 0/1 | 7/9 |
| `watcher.delete_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `watcher.execute_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `watcher.get_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `watcher.get_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `watcher.put_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 0/1 | 7/9 |
| `watcher.query_watches` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `watcher.start` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `watcher.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `watcher.stop` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | 8/9 |
| `watcher.update_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 0/1 | 7/9 |

Section total: 100/117

Gaps in watcher:

- Missing examples: `watcher.ack_watch` (CLI), `watcher.activate_watch` (CLI, Response), `watcher.deactivate_watch` (CLI, Response), `watcher.delete_watch` (CLI), `watcher.execute_watch` (CLI), `watcher.get_settings` (CLI), `watcher.get_watch` (CLI), `watcher.put_watch` (CLI, Response), `watcher.query_watches` (CLI), `watcher.start` (CLI), `watcher.stats` (CLI), `watcher.stop` (CLI), `watcher.update_settings` (CLI, Response)
- Unsupported by the client, not counted: `watcher.ack_watch` (C#), `watcher.activate_watch` (C#), `watcher.deactivate_watch` (C#), `watcher.delete_watch` (C#), `watcher.execute_watch` (C#), `watcher.get_settings` (C#), `watcher.get_watch` (C#), `watcher.put_watch` (C#), `watcher.query_watches` (C#), `watcher.start` (C#), `watcher.stats` (C#), `watcher.stop` (C#), `watcher.update_settings` (C#)

## xpack

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `xpack.info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |
| `xpack.usage` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 9/10 |

Section total: 18/20

Gaps in xpack:

- Missing examples: `xpack.info` (CLI), `xpack.usage` (CLI)
