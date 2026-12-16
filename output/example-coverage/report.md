# Example coverage: `output/example-coverage/coverage.json`

Each cell is found/required. "no body" means the operation has no request body, or no 2xx response with a body. "unsupported" means the client doesn't ship the endpoint. Neither is counted.

**Total: 5736/6344 (90.4%)**

| Namespace | Endpoints | Covered |
| --- | --- | --- |
| [_global](#_global) | 47 | 479/513 (93.4%) |
| [async_search](#async_search) | 4 | 42/44 (95.5%) |
| [cat](#cat) | 27 | 259/269 (96.3%) |
| [ccr](#ccr) | 13 | 142/143 (99.3%) |
| [cluster](#cluster) | 16 | 131/171 (76.6%) |
| [connector](#connector) | 29 | 240/290 (82.8%) |
| [dangling_indices](#dangling_indices) | 3 | 32/33 (97.0%) |
| [encryption](#encryption) | 1 | 11/11 (100.0%) |
| [enrich](#enrich) | 5 | 50/55 (90.9%) |
| [eql](#eql) | 4 | 42/44 (95.5%) |
| [esql](#esql) | 16 | 145/172 (84.3%) |
| [features](#features) | 2 | 22/22 (100.0%) |
| [fleet](#fleet) | 3 | 0/28 (0.0%) |
| [graph](#graph) | 1 | 10/11 (90.9%) |
| [ilm](#ilm) | 11 | 119/121 (98.3%) |
| [indices](#indices) | 71 | 700/777 (90.1%) |
| [inference](#inference) | 45 | 410/486 (84.4%) |
| [ingest](#ingest) | 12 | 92/132 (69.7%) |
| [license](#license) | 7 | 76/77 (98.7%) |
| [logstash](#logstash) | 3 | 27/28 (96.4%) |
| [migration](#migration) | 3 | 30/30 (100.0%) |
| [ml](#ml) | 71 | 709/780 (90.9%) |
| [nodes](#nodes) | 7 | 52/77 (67.5%) |
| [project](#project) | 6 | 66/66 (100.0%) |
| [prometheus](#prometheus) | 9 | 72/79 (91.1%) |
| [query_rules](#query_rules) | 8 | 84/88 (95.5%) |
| [rollup](#rollup) | 8 | 87/88 (98.9%) |
| [search_application](#search_application) | 10 | 103/110 (93.6%) |
| [searchable_snapshots](#searchable_snapshots) | 4 | 41/44 (93.2%) |
| [security](#security) | 68 | 701/745 (94.1%) |
| [simulate](#simulate) | 1 | 11/11 (100.0%) |
| [slm](#slm) | 9 | 85/99 (85.9%) |
| [snapshot](#snapshot) | 13 | 135/143 (94.4%) |
| [sql](#sql) | 6 | 60/66 (90.9%) |
| [ssl](#ssl) | 1 | 11/11 (100.0%) |
| [streams](#streams) | 3 | 33/33 (100.0%) |
| [synonyms](#synonyms) | 7 | 75/77 (97.4%) |
| [tasks](#tasks) | 3 | 31/33 (93.9%) |
| [text_structure](#text_structure) | 4 | 42/42 (100.0%) |
| [transform](#transform) | 13 | 131/143 (91.6%) |
| [watcher](#watcher) | 13 | 126/130 (96.9%) |
| [xpack](#xpack) | 2 | 22/22 (100.0%) |

## _global

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `bulk` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 10/11 |
| `cancel_reindex` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `clear_scroll` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `close_point_in_time` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `count` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `create` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `delete_by_query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `delete_by_query_rethrottle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `delete_script` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `exists` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | no body | 10/10 |
| `exists_source` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | no body | 10/10 |
| `explain` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `field_caps` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `get_reindex` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `get_script` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `get_script_context` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `get_script_languages` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `get_source` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `health_report` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `index` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `knn_eval` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `list_reindex` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `mget` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `msearch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 9/11 |
| `msearch_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 9/11 |
| `mtermvectors` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `open_point_in_time` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ping` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | no body | 0/10 |
| `put_script` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `rank_eval` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `reindex` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `reindex_rethrottle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `render_search_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 9/11 |
| `scripts_painless_execute` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `scroll` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `search` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `search_mvt` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `search_shards` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `search_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `terms_enum` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `termvectors` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `update` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `update_by_query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `update_by_query_rethrottle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |

Section total: 479/513

Gaps in _global:

- Missing examples: `bulk` (Java), `clear_scroll` (Response), `delete_by_query_rethrottle` (Response), `delete_script` (Response), `get_script` (Response), `get_script_context` (Response), `get_script_languages` (Response), `get_source` (Response), `health_report` (Response), `mget` (Response), `msearch` (Java, Response), `msearch_template` (Java, Response), `mtermvectors` (Response), `ping` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request), `put_script` (Response), `rank_eval` (Response), `reindex` (Response), `render_search_template` (CLI, Response), `scroll` (Response), `search_template` (Response), `update_by_query` (Response), `update_by_query_rethrottle` (Response)
- Unsupported by the client, not counted: `knn_eval` (CLI)

## async_search

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `async_search.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `async_search.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `async_search.status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `async_search.submit` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 10/11 |

Section total: 42/44

Gaps in async_search:

- Missing examples: `async_search.delete` (Response), `async_search.submit` (CLI)

## cat

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cat.aliases` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.allocation` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.circuit_breaker` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | unsupported | 1/1 | 1/1 | 1/1 | 9/9 |
| `cat.component_templates` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.count` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.fielddata` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.health` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.help` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `cat.indices` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.master` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.ml_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.ml_datafeeds` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.ml_jobs` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.ml_trained_models` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.nodeattrs` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.nodes` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.pending_tasks` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.plugins` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.recovery` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.repositories` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.segments` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.shards` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.snapshots` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.tasks` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.templates` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.thread_pool` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `cat.transforms` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |

Section total: 259/269

Gaps in cat:

- Missing examples: `cat.help` (Python, JavaScript, Ruby, PHP, curl, CLI, Java, Go, Request, Response)
- Unsupported by the client, not counted: `cat.aliases` (C#), `cat.allocation` (C#), `cat.circuit_breaker` (C#, Java), `cat.component_templates` (C#), `cat.count` (C#), `cat.fielddata` (C#), `cat.health` (C#), `cat.help` (C#), `cat.indices` (C#), `cat.master` (C#), `cat.ml_data_frame_analytics` (C#), `cat.ml_datafeeds` (C#), `cat.ml_jobs` (C#), `cat.ml_trained_models` (C#), `cat.nodeattrs` (C#), `cat.nodes` (C#), `cat.pending_tasks` (C#), `cat.plugins` (C#), `cat.recovery` (C#), `cat.repositories` (C#), `cat.segments` (C#), `cat.shards` (C#), `cat.snapshots` (C#), `cat.tasks` (C#), `cat.templates` (C#), `cat.thread_pool` (C#), `cat.transforms` (C#)

## ccr

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ccr.delete_auto_follow_pattern` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ccr.follow` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 10/11 |
| `ccr.follow_info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ccr.follow_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ccr.forget_follower` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ccr.get_auto_follow_pattern` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ccr.pause_auto_follow_pattern` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ccr.pause_follow` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ccr.put_auto_follow_pattern` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ccr.resume_auto_follow_pattern` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ccr.resume_follow` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ccr.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ccr.unfollow` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |

Section total: 142/143

Gaps in ccr:

- Missing examples: `ccr.follow` (C#)

## cluster

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cluster.allocation_explain` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `cluster.delete_component_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `cluster.delete_voting_config_exclusions` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | no body | 0/10 |
| `cluster.exists_component_template` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | no body | 0/10 |
| `cluster.get_component_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `cluster.get_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `cluster.health` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `cluster.info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `cluster.pending_tasks` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `cluster.post_voting_config_exclusions` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | no body | 0/10 |
| `cluster.put_component_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `cluster.put_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `cluster.remote_info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `cluster.reroute` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 0/1 | 9/10 |
| `cluster.state` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 0/1 | 9/10 |
| `cluster.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |

Section total: 131/171

Gaps in cluster:

- Missing examples: `cluster.delete_component_template` (Response), `cluster.delete_voting_config_exclusions` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request), `cluster.exists_component_template` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request), `cluster.get_settings` (Response), `cluster.info` (Response), `cluster.pending_tasks` (Response), `cluster.post_voting_config_exclusions` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request), `cluster.put_component_template` (Response), `cluster.put_settings` (Response), `cluster.remote_info` (Response), `cluster.reroute` (Response), `cluster.state` (Response), `cluster.stats` (Response)
- Unsupported by the client, not counted: `cluster.reroute` (C#), `cluster.state` (C#)

## connector

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `connector.check_in` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `connector.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `connector.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 0/1 | 9/10 |
| `connector.list` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 0/1 | 9/10 |
| `connector.post` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `connector.put` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `connector.sync_job_cancel` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 0/1 | 9/10 |
| `connector.sync_job_check_in` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 0/1 | 9/10 |
| `connector.sync_job_claim` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 0/1 | 9/10 |
| `connector.sync_job_delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `connector.sync_job_error` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 0/1 | 9/10 |
| `connector.sync_job_get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 0/1 | 9/10 |
| `connector.sync_job_list` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 0/1 | 9/10 |
| `connector.sync_job_post` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 0/1 | 9/10 |
| `connector.sync_job_update_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 0/1 | 9/10 |
| `connector.update_active_filtering` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `connector.update_api_key_id` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `connector.update_configuration` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `connector.update_error` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `connector.update_features` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `connector.update_filtering` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `connector.update_filtering_validation` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `connector.update_index_name` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `connector.update_name` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `connector.update_native` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `connector.update_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `connector.update_scheduling` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `connector.update_service_type` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `connector.update_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |

Section total: 240/290

Gaps in connector:

- Missing examples: `connector.get` (Response), `connector.list` (Response), `connector.post` (Python, JavaScript, Ruby, PHP, curl, CLI, Java, Go, Request, Response), `connector.sync_job_cancel` (Response), `connector.sync_job_check_in` (Response), `connector.sync_job_claim` (Response), `connector.sync_job_error` (Response), `connector.sync_job_get` (Response), `connector.sync_job_list` (Response), `connector.sync_job_post` (Response), `connector.sync_job_update_stats` (Response), `connector.update_active_filtering` (Python, JavaScript, Ruby, PHP, curl, CLI, Java, Go, Request, Response), `connector.update_filtering_validation` (Python, JavaScript, Ruby, PHP, curl, CLI, Java, Go, Request, Response), `connector.update_native` (Python, JavaScript, Ruby, PHP, curl, CLI, Java, Go, Request, Response)
- Unsupported by the client, not counted: `connector.check_in` (C#), `connector.delete` (C#), `connector.get` (C#), `connector.list` (C#), `connector.post` (C#), `connector.put` (C#), `connector.sync_job_cancel` (C#), `connector.sync_job_check_in` (C#), `connector.sync_job_claim` (C#), `connector.sync_job_delete` (C#), `connector.sync_job_error` (C#), `connector.sync_job_get` (C#), `connector.sync_job_list` (C#), `connector.sync_job_post` (C#), `connector.sync_job_update_stats` (C#), `connector.update_active_filtering` (C#), `connector.update_api_key_id` (C#), `connector.update_configuration` (C#), `connector.update_error` (C#), `connector.update_features` (C#), `connector.update_filtering` (C#), `connector.update_filtering_validation` (C#), `connector.update_index_name` (C#), `connector.update_name` (C#), `connector.update_native` (C#), `connector.update_pipeline` (C#), `connector.update_scheduling` (C#), `connector.update_service_type` (C#), `connector.update_status` (C#)

## dangling_indices

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `dangling_indices.delete_dangling_index` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `dangling_indices.import_dangling_index` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `dangling_indices.list_dangling_indices` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |

Section total: 32/33

Gaps in dangling_indices:

- Missing examples: `dangling_indices.delete_dangling_index` (Response)

## encryption

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `encryption.reset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |

Section total: 11/11

## enrich

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `enrich.delete_policy` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `enrich.execute_policy` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `enrich.get_policy` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `enrich.put_policy` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `enrich.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |

Section total: 50/55

Gaps in enrich:

- Missing examples: `enrich.delete_policy` (Response), `enrich.execute_policy` (Response), `enrich.get_policy` (Response), `enrich.put_policy` (Response), `enrich.stats` (Response)

## eql

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `eql.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `eql.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `eql.get_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `eql.search` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |

Section total: 42/44

Gaps in eql:

- Missing examples: `eql.delete` (Response), `eql.get` (Response)

## esql

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `esql.async_query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 0/1 | 9/10 |
| `esql.async_query_delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 0/1 | 9/10 |
| `esql.async_query_get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 0/1 | 9/10 |
| `esql.async_query_stop` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 0/1 | 9/10 |
| `esql.delete_data_source` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `esql.delete_dataset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `esql.delete_view` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `esql.get_data_source` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `esql.get_dataset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `esql.get_query` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `esql.get_view` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `esql.list_queries` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `esql.put_data_source` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `esql.put_dataset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `esql.put_view` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `esql.query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |

Section total: 145/172

Gaps in esql:

- Missing examples: `esql.async_query` (Response), `esql.async_query_delete` (Response), `esql.async_query_get` (Response), `esql.async_query_stop` (Response), `esql.get_query` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `esql.list_queries` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `esql.query` (Response)
- Unsupported by the client, not counted: `esql.async_query` (Java), `esql.async_query_delete` (Java), `esql.async_query_get` (Java), `esql.async_query_stop` (Java)

## features

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `features.get_features` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `features.reset_features` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |

Section total: 22/22

## fleet

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `fleet.global_checkpoints` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | unsupported | 0/1 | 0/1 | 0/1 | 0/9 |
| `fleet.msearch` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | unsupported | 0/1 | 0/1 | 0/1 | 0/9 |
| `fleet.search` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |

Section total: 0/28

Gaps in fleet:

- Missing examples: `fleet.global_checkpoints` (Python, JavaScript, Ruby, PHP, curl, CLI, Go, Request, Response), `fleet.msearch` (Python, JavaScript, Ruby, PHP, curl, CLI, Go, Request, Response), `fleet.search` (Python, JavaScript, Ruby, PHP, curl, CLI, Java, Go, Request, Response)
- Unsupported by the client, not counted: `fleet.global_checkpoints` (C#, Java), `fleet.msearch` (C#, Java), `fleet.search` (C#)

## graph

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `graph.explore` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |

Section total: 10/11

Gaps in graph:

- Missing examples: `graph.explore` (Response)

## ilm

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ilm.delete_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ilm.explain_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ilm.get_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ilm.get_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ilm.migrate_to_data_tiers` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ilm.move_to_step` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ilm.put_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 10/11 |
| `ilm.remove_policy` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ilm.retry` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ilm.start` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ilm.stop` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |

Section total: 119/121

Gaps in ilm:

- Missing examples: `ilm.put_lifecycle` (CLI), `ilm.retry` (Response)

## indices

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `indices.add_block` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.analyze` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.cancel_migrate_reindex` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.clear_cache` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.clone` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.close` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.create` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.create_data_stream` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.create_from` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.data_streams_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.delete_alias` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.delete_data_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.delete_data_stream` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.delete_data_stream_options` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/11 |
| `indices.delete_index_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.delete_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.disk_usage` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.downsample` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.exists` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | no body | 10/10 |
| `indices.exists_alias` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | no body | 10/10 |
| `indices.exists_index_template` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | no body | 0/10 |
| `indices.exists_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | no body | 10/10 |
| `indices.explain_data_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.field_usage_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.flush` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.forcemerge` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.get_alias` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.get_data_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.get_data_lifecycle_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.get_data_stream` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.get_data_stream_mappings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.get_data_stream_options` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `indices.get_data_stream_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.get_field_mapping` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.get_index_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.get_mapping` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.get_migrate_reindex_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.get_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.get_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.migrate_reindex` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.migrate_to_data_stream` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.modify_data_stream` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.open` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.promote_data_stream` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.put_alias` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.put_data_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.put_data_stream_mappings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.put_data_stream_options` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `indices.put_data_stream_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.put_index_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.put_mapping` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.put_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.put_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.recovery` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.refresh` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.reload_search_analyzers` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.remove_block` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.resolve_cluster` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.resolve_index` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.rollover` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.segments` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.shard_stores` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.shrink` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.simulate_index_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 10/11 |
| `indices.simulate_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.split` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `indices.update_aliases` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `indices.validate_query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |

Section total: 700/777

Gaps in indices:

- Missing examples: `indices.cancel_migrate_reindex` (Response), `indices.clear_cache` (Response), `indices.clone` (Response), `indices.create` (Response), `indices.create_data_stream` (Response), `indices.create_from` (Response), `indices.delete` (Response), `indices.delete_alias` (Response), `indices.delete_data_stream` (Response), `indices.delete_data_stream_options` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request), `indices.delete_index_template` (Response), `indices.delete_template` (Response), `indices.downsample` (Response), `indices.exists_index_template` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request), `indices.flush` (Response), `indices.forcemerge` (Response), `indices.get` (Response), `indices.get_alias` (Response), `indices.get_data_stream_options` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `indices.get_mapping` (Response), `indices.get_migrate_reindex_status` (Response), `indices.get_settings` (Response), `indices.get_template` (Response), `indices.migrate_reindex` (Response), `indices.migrate_to_data_stream` (Response), `indices.modify_data_stream` (Response), `indices.promote_data_stream` (Response), `indices.put_alias` (Response), `indices.put_data_stream_options` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `indices.put_index_template` (Response), `indices.put_mapping` (Response), `indices.put_settings` (Response), `indices.put_template` (Response), `indices.refresh` (Response), `indices.shrink` (Response), `indices.simulate_index_template` (C#), `indices.split` (Response), `indices.stats` (Response), `indices.validate_query` (Response)

## inference

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `inference.chat_completion` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | unsupported | unsupported | 1/1 | 1/1 | 1/1 | 8/8 |
| `inference.chat_completion_streaming` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | unsupported | unsupported | 1/1 | 1/1 | 1/1 | 8/8 |
| `inference.chat_completion_unified` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `inference.completion` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `inference.decision` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 9/9 |
| `inference.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.delete_region_policy` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/11 |
| `inference.document_extraction` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `inference.embedding` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `inference.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.get_region_policy` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/11 |
| `inference.inference` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `inference.put` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.put_ai21` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.put_alibabacloud` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.put_amazonbedrock` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.put_amazonsagemaker` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.put_anthropic` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.put_azureaistudio` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.put_azureopenai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `inference.put_cohere` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.put_contextualai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.put_custom` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.put_deepseek` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `inference.put_elasticsearch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `inference.put_elser` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `inference.put_fireworksai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `inference.put_googleaistudio` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.put_googlevertexai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.put_groq` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.put_hugging_face` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.put_jinaai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `inference.put_llama` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.put_mistral` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.put_nvidia` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `inference.put_openai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.put_openshift_ai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `inference.put_region_policy` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `inference.put_voyageai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.put_watsonx` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.rerank` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `inference.sparse_embedding` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `inference.stream_completion` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `inference.text_embedding` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `inference.update` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |

Section total: 410/486

Gaps in inference:

- Missing examples: `inference.chat_completion_unified` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `inference.delete` (Response), `inference.delete_region_policy` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request), `inference.get` (Response), `inference.get_region_policy` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request), `inference.inference` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `inference.put` (Response), `inference.put_ai21` (Response), `inference.put_alibabacloud` (Response), `inference.put_amazonbedrock` (Response), `inference.put_amazonsagemaker` (Response), `inference.put_anthropic` (Response), `inference.put_azureaistudio` (Response), `inference.put_cohere` (Response), `inference.put_contextualai` (Response), `inference.put_custom` (Response), `inference.put_deepseek` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `inference.put_googleaistudio` (Response), `inference.put_googlevertexai` (Response), `inference.put_groq` (Response), `inference.put_hugging_face` (Response), `inference.put_llama` (Response), `inference.put_mistral` (Response), `inference.put_openai` (Response), `inference.put_voyageai` (Response), `inference.put_watsonx` (Response), `inference.stream_completion` (Response), `inference.update` (Response)
- Unsupported by the client, not counted: `inference.chat_completion` (CLI, C#, Java), `inference.chat_completion_streaming` (CLI, C#, Java), `inference.decision` (CLI, Java), `inference.document_extraction` (CLI)

## ingest

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ingest.delete_geoip_database` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `ingest.delete_ip_location_database` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ingest.delete_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ingest.geo_ip_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ingest.get_geoip_database` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `ingest.get_ip_location_database` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ingest.get_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ingest.processor_grok` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ingest.put_geoip_database` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `ingest.put_ip_location_database` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ingest.put_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ingest.simulate` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |

Section total: 92/132

Gaps in ingest:

- Missing examples: `ingest.delete_geoip_database` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `ingest.delete_ip_location_database` (Response), `ingest.delete_pipeline` (Response), `ingest.geo_ip_stats` (Response), `ingest.get_geoip_database` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `ingest.get_ip_location_database` (Response), `ingest.processor_grok` (Response), `ingest.put_geoip_database` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `ingest.put_ip_location_database` (Response), `ingest.put_pipeline` (Response)

## license

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `license.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `license.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `license.get_basic_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `license.get_trial_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `license.post` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `license.post_start_basic` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `license.post_start_trial` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |

Section total: 76/77

Gaps in license:

- Missing examples: `license.delete` (Response)

## logstash

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `logstash.delete_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | no body | 9/9 |
| `logstash.get_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `logstash.put_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 1/1 | 1/1 | no body | 8/9 |

Section total: 27/28

Gaps in logstash:

- Missing examples: `logstash.put_pipeline` (CLI)
- Unsupported by the client, not counted: `logstash.delete_pipeline` (C#), `logstash.get_pipeline` (C#), `logstash.put_pipeline` (C#)

## migration

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `migration.deprecations` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `migration.get_feature_upgrade_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `migration.post_feature_upgrade` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |

Section total: 30/30

Gaps in migration:

- Unsupported by the client, not counted: `migration.deprecations` (C#), `migration.get_feature_upgrade_status` (C#), `migration.post_feature_upgrade` (C#)

## ml

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ml.clear_trained_model_deployment_cache` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ml.close_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ml.delete_calendar` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ml.delete_calendar_event` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ml.delete_calendar_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ml.delete_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ml.delete_datafeed` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ml.delete_expired_data` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ml.delete_filter` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ml.delete_forecast` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ml.delete_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ml.delete_model_snapshot` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ml.delete_trained_model` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ml.delete_trained_model_alias` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ml.estimate_model_memory` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ml.evaluate_data_frame` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ml.explain_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ml.flush_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.forecast` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.get_buckets` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.get_calendar_events` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.get_calendars` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.get_categories` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.get_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.get_data_frame_analytics_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.get_datafeed_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.get_datafeeds` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.get_filters` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.get_influencers` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.get_job_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.get_jobs` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.get_memory_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.get_model_snapshot_upgrade_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.get_model_snapshots` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.get_overall_buckets` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.get_records` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.get_trained_models` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.get_trained_models_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.infer_trained_model` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.open_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ml.post_calendar_events` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.post_data` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `ml.preview_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.preview_datafeed` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.put_calendar` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.put_calendar_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.put_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.put_datafeed` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.put_filter` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.put_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `ml.put_trained_model` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `ml.put_trained_model_alias` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.put_trained_model_definition_part` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.put_trained_model_vocabulary` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.reset_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.revert_model_snapshot` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.set_upgrade_mode` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.start_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.start_datafeed` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.start_trained_model_deployment` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.stop_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.stop_datafeed` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.stop_trained_model_deployment` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.update_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.update_datafeed` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.update_filter` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.update_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.update_model_snapshot` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.update_trained_model_deployment` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `ml.upgrade_job_snapshot` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |

Section total: 709/780

Gaps in ml:

- Missing examples: `ml.flush_job` (Response), `ml.forecast` (Response), `ml.get_buckets` (Response), `ml.get_calendar_events` (Response), `ml.get_calendars` (Response), `ml.get_categories` (Response), `ml.get_data_frame_analytics` (Response), `ml.get_data_frame_analytics_stats` (Response), `ml.get_datafeed_stats` (Response), `ml.get_datafeeds` (Response), `ml.get_filters` (Response), `ml.get_influencers` (Response), `ml.get_job_stats` (Response), `ml.get_jobs` (Response), `ml.get_memory_stats` (Response), `ml.get_model_snapshot_upgrade_stats` (Response), `ml.get_model_snapshots` (Response), `ml.get_overall_buckets` (Response), `ml.get_records` (Response), `ml.get_trained_models` (Response), `ml.get_trained_models_stats` (Response), `ml.infer_trained_model` (Response), `ml.info` (Response), `ml.post_calendar_events` (Response), `ml.post_data` (Python, JavaScript, Ruby, PHP, curl, CLI, Java, Go, Request, Response), `ml.preview_data_frame_analytics` (Response), `ml.preview_datafeed` (Response), `ml.put_calendar` (Response), `ml.put_calendar_job` (Response), `ml.put_data_frame_analytics` (Response), `ml.put_datafeed` (Response), `ml.put_filter` (Response), `ml.put_trained_model` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `ml.put_trained_model_alias` (Response), `ml.put_trained_model_definition_part` (Response), `ml.put_trained_model_vocabulary` (Response), `ml.reset_job` (Response), `ml.revert_model_snapshot` (Response), `ml.set_upgrade_mode` (Response), `ml.start_data_frame_analytics` (Response), `ml.start_datafeed` (Response), `ml.start_trained_model_deployment` (Response), `ml.stop_data_frame_analytics` (Response), `ml.stop_datafeed` (Response), `ml.stop_trained_model_deployment` (Response), `ml.update_data_frame_analytics` (Response), `ml.update_datafeed` (Response), `ml.update_filter` (Response), `ml.update_job` (Response), `ml.update_model_snapshot` (Response), `ml.update_trained_model_deployment` (Response), `ml.upgrade_job_snapshot` (Response)
- Unsupported by the client, not counted: `ml.post_data` (C#)

## nodes

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `nodes.clear_repositories_metering_archive` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `nodes.get_repositories_metering_info` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `nodes.hot_threads` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `nodes.info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `nodes.reload_secure_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `nodes.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `nodes.usage` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |

Section total: 52/77

Gaps in nodes:

- Missing examples: `nodes.clear_repositories_metering_archive` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `nodes.get_repositories_metering_info` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `nodes.hot_threads` (Response), `nodes.stats` (Response), `nodes.usage` (Response)

## project

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `project.create_many_routing` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `project.create_routing` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `project.delete_routing` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `project.get_many_routing` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `project.get_routing` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `project.tags` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |

Section total: 66/66

## prometheus

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `prometheus.label_values` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 9/9 |
| `prometheus.labels` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 9/9 |
| `prometheus.metadata` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 9/9 |
| `prometheus.query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 9/9 |
| `prometheus.query_exemplars` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | unsupported | unsupported | 1/1 | 1/1 | 1/1 | 8/8 |
| `prometheus.query_range` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 9/9 |
| `prometheus.remote_write` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | unsupported | unsupported | 0/1 | 0/1 | no body | 0/7 |
| `prometheus.series` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 9/9 |
| `prometheus.status_buildinfo` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |

Section total: 72/79

Gaps in prometheus:

- Missing examples: `prometheus.remote_write` (Python, JavaScript, Ruby, PHP, curl, Go, Request)
- Unsupported by the client, not counted: `prometheus.label_values` (CLI, Java), `prometheus.labels` (CLI, Java), `prometheus.metadata` (CLI, Java), `prometheus.query` (CLI, Java), `prometheus.query_exemplars` (CLI, C#, Java), `prometheus.query_range` (CLI, Java), `prometheus.remote_write` (CLI, C#, Java), `prometheus.series` (CLI, Java), `prometheus.status_buildinfo` (CLI)

## query_rules

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `query_rules.delete_rule` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `query_rules.delete_ruleset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `query_rules.get_rule` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `query_rules.get_ruleset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `query_rules.list_rulesets` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `query_rules.put_rule` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `query_rules.put_ruleset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `query_rules.test` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |

Section total: 84/88

Gaps in query_rules:

- Missing examples: `query_rules.delete_rule` (Response), `query_rules.delete_ruleset` (Response), `query_rules.put_rule` (Response), `query_rules.put_ruleset` (Response)

## rollup

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `rollup.delete_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `rollup.get_jobs` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `rollup.get_rollup_caps` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `rollup.get_rollup_index_caps` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `rollup.put_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `rollup.rollup_search` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `rollup.start_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `rollup.stop_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |

Section total: 87/88

Gaps in rollup:

- Missing examples: `rollup.stop_job` (Response)

## search_application

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `search_application.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `search_application.delete_behavioral_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `search_application.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `search_application.get_behavioral_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `search_application.list` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `search_application.post_behavioral_analytics_event` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `search_application.put` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 9/11 |
| `search_application.put_behavioral_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `search_application.render_query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `search_application.search` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |

Section total: 103/110

Gaps in search_application:

- Missing examples: `search_application.delete` (Response), `search_application.delete_behavioral_analytics` (Response), `search_application.post_behavioral_analytics_event` (Response), `search_application.put` (C#, Response), `search_application.put_behavioral_analytics` (Response), `search_application.search` (Response)

## searchable_snapshots

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `searchable_snapshots.cache_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `searchable_snapshots.clear_cache` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `searchable_snapshots.mount` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `searchable_snapshots.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |

Section total: 41/44

Gaps in searchable_snapshots:

- Missing examples: `searchable_snapshots.clear_cache` (Response), `searchable_snapshots.mount` (Response), `searchable_snapshots.stats` (Response)

## security

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `security.activate_user_profile` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.authenticate` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.bulk_delete_role` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.bulk_put_role` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.bulk_update_api_keys` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.change_password` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `security.clear_api_key_cache` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `security.clear_cached_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `security.clear_cached_realms` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `security.clear_cached_roles` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `security.clear_cached_service_tokens` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `security.clone_api_key` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `security.create_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.create_cross_cluster_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.create_service_token` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.delegate_pki` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.delete_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.delete_role` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.delete_role_mapping` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.delete_service_token` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.delete_user` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.delete_user_managed_service_account` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `security.disable_user` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `security.disable_user_profile` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `security.enable_user` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `security.enable_user_profile` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `security.enroll_kibana` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.enroll_node` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/11 |
| `security.get_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.get_builtin_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.get_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.get_role` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.get_role_mapping` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.get_service_accounts` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.get_service_credentials` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.get_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `security.get_stats` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/11 |
| `security.get_token` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.get_user` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.get_user_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.get_user_profile` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.grant_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `security.has_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.has_privileges_user_profile` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.invalidate_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.invalidate_token` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.oidc_authenticate` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.oidc_logout` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.oidc_prepare_authentication` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.put_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.put_role` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.put_role_mapping` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.put_user` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.put_user_managed_service_account` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `security.query_api_keys` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.query_role` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.query_user` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.saml_authenticate` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.saml_complete_logout` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | no body | 10/10 |
| `security.saml_invalidate` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.saml_logout` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.saml_prepare_authentication` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.saml_service_provider_metadata` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.suggest_user_profiles` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.update_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.update_cross_cluster_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `security.update_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `security.update_user_profile_data` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |

Section total: 701/745

Gaps in security:

- Missing examples: `security.change_password` (Response), `security.clear_api_key_cache` (Response), `security.clear_cached_privileges` (Response), `security.clear_cached_realms` (Response), `security.clear_cached_roles` (Response), `security.clear_cached_service_tokens` (Response), `security.clone_api_key` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `security.disable_user` (Response), `security.disable_user_profile` (Response), `security.enable_user` (Response), `security.enable_user_profile` (Response), `security.enroll_node` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request), `security.get_settings` (Response), `security.get_stats` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request), `security.grant_api_key` (Response), `security.update_settings` (Response)
- Unsupported by the client, not counted: `security.delete_user_managed_service_account` (CLI), `security.put_user_managed_service_account` (CLI)

## simulate

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `simulate.ingest` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |

Section total: 11/11

## slm

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `slm.delete_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `slm.execute_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `slm.execute_retention` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `slm.get_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `slm.get_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `slm.get_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `slm.put_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `slm.start` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `slm.stop` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |

Section total: 85/99

Gaps in slm:

- Missing examples: `slm.delete_lifecycle` (Response), `slm.execute_retention` (Response), `slm.put_lifecycle` (Response), `slm.stop` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response)

## snapshot

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `snapshot.cleanup_repository` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `snapshot.clone` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `snapshot.create` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `snapshot.create_repository` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 9/11 |
| `snapshot.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `snapshot.delete_repository` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `snapshot.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `snapshot.get_repository` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `snapshot.repository_analyze` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `snapshot.repository_verify_integrity` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `snapshot.restore` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `snapshot.status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `snapshot.verify_repository` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |

Section total: 135/143

Gaps in snapshot:

- Missing examples: `snapshot.clone` (Response), `snapshot.create_repository` (CLI, Response), `snapshot.delete_repository` (Response), `snapshot.repository_analyze` (Response), `snapshot.repository_verify_integrity` (Response), `snapshot.restore` (Response), `snapshot.verify_repository` (Response)

## sql

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `sql.clear_cursor` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `sql.delete_async` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `sql.get_async` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `sql.get_async_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `sql.query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `sql.translate` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |

Section total: 60/66

Gaps in sql:

- Missing examples: `sql.clear_cursor` (Response), `sql.delete_async` (Response), `sql.get_async` (Response), `sql.get_async_status` (Response), `sql.query` (Response), `sql.translate` (Response)

## ssl

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ssl.certificates` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |

Section total: 11/11

## streams

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `streams.logs_disable` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `streams.logs_enable` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `streams.status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |

Section total: 33/33

## synonyms

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `synonyms.delete_synonym` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `synonyms.delete_synonym_rule` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `synonyms.get_synonym` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `synonyms.get_synonym_rule` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `synonyms.get_synonyms_sets` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `synonyms.put_synonym` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `synonyms.put_synonym_rule` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |

Section total: 75/77

Gaps in synonyms:

- Missing examples: `synonyms.delete_synonym` (Response), `synonyms.put_synonym` (Response)

## tasks

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `tasks.cancel` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 1/1 | 0/1 | 9/11 |
| `tasks.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `tasks.list` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |

Section total: 31/33

Gaps in tasks:

- Missing examples: `tasks.cancel` (C#, Response)

## text_structure

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `text_structure.find_field_structure` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `text_structure.find_message_structure` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `text_structure.find_structure` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | unsupported | 1/1 | 1/1 | 1/1 | 9/9 |
| `text_structure.test_grok_pattern` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |

Section total: 42/42

Gaps in text_structure:

- Unsupported by the client, not counted: `text_structure.find_structure` (C#, Java)

## transform

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `transform.delete_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `transform.get_node_stats` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `transform.get_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `transform.get_transform_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `transform.preview_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `transform.put_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `transform.reset_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `transform.schedule_now_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `transform.set_upgrade_mode` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 10/11 |
| `transform.start_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `transform.stop_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `transform.update_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `transform.upgrade_transforms` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |

Section total: 131/143

Gaps in transform:

- Missing examples: `transform.get_node_stats` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `transform.set_upgrade_mode` (Response)

## watcher

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `watcher.ack_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `watcher.activate_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 0/1 | 9/10 |
| `watcher.deactivate_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 0/1 | 9/10 |
| `watcher.delete_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `watcher.execute_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `watcher.get_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `watcher.get_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `watcher.put_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 0/1 | 9/10 |
| `watcher.query_watches` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `watcher.start` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `watcher.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `watcher.stop` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 1/1 | 10/10 |
| `watcher.update_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 1/1 | 0/1 | 9/10 |

Section total: 126/130

Gaps in watcher:

- Missing examples: `watcher.activate_watch` (Response), `watcher.deactivate_watch` (Response), `watcher.put_watch` (Response), `watcher.update_settings` (Response)
- Unsupported by the client, not counted: `watcher.ack_watch` (C#), `watcher.activate_watch` (C#), `watcher.deactivate_watch` (C#), `watcher.delete_watch` (C#), `watcher.execute_watch` (C#), `watcher.get_settings` (C#), `watcher.get_watch` (C#), `watcher.put_watch` (C#), `watcher.query_watches` (C#), `watcher.start` (C#), `watcher.stats` (C#), `watcher.stop` (C#), `watcher.update_settings` (C#)

## xpack

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `xpack.info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |
| `xpack.usage` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 11/11 |

Section total: 22/22
