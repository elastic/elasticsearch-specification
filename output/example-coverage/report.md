# Example coverage: `output/example-coverage/coverage.json`

Each cell is found/required. "no body" means the operation has no request body, or no 2xx response with a body. "unsupported" means the client doesn't ship the endpoint. Neither is counted.

**Total: 4536/6341 (71.5%)**

| Namespace | Endpoints | Covered |
| --- | --- | --- |
| [_global](#_global) | 47 | 382/512 (74.6%) |
| [async_search](#async_search) | 4 | 35/44 (79.5%) |
| [cat](#cat) | 27 | 207/269 (77.0%) |
| [ccr](#ccr) | 13 | 116/143 (81.1%) |
| [cluster](#cluster) | 16 | 104/171 (60.8%) |
| [connector](#connector) | 29 | 190/290 (65.5%) |
| [dangling_indices](#dangling_indices) | 3 | 24/33 (72.7%) |
| [encryption](#encryption) | 1 | 9/11 (81.8%) |
| [enrich](#enrich) | 5 | 40/55 (72.7%) |
| [eql](#eql) | 4 | 34/44 (77.3%) |
| [esql](#esql) | 16 | 96/172 (55.8%) |
| [features](#features) | 2 | 18/22 (81.8%) |
| [fleet](#fleet) | 3 | 0/28 (0.0%) |
| [graph](#graph) | 1 | 8/11 (72.7%) |
| [ilm](#ilm) | 11 | 97/121 (80.2%) |
| [indices](#indices) | 71 | 565/777 (72.7%) |
| [inference](#inference) | 45 | 318/487 (65.3%) |
| [ingest](#ingest) | 12 | 74/132 (56.1%) |
| [license](#license) | 7 | 62/77 (80.5%) |
| [logstash](#logstash) | 3 | 22/28 (78.6%) |
| [migration](#migration) | 3 | 24/30 (80.0%) |
| [ml](#ml) | 71 | 569/780 (72.9%) |
| [nodes](#nodes) | 7 | 42/77 (54.5%) |
| [project](#project) | 6 | 54/66 (81.8%) |
| [prometheus](#prometheus) | 9 | 16/78 (20.5%) |
| [query_rules](#query_rules) | 8 | 68/88 (77.3%) |
| [rollup](#rollup) | 8 | 71/88 (80.7%) |
| [search_application](#search_application) | 10 | 83/110 (75.5%) |
| [searchable_snapshots](#searchable_snapshots) | 4 | 33/44 (75.0%) |
| [security](#security) | 68 | 559/743 (75.2%) |
| [simulate](#simulate) | 1 | 9/11 (81.8%) |
| [slm](#slm) | 9 | 69/99 (69.7%) |
| [snapshot](#snapshot) | 13 | 110/143 (76.9%) |
| [sql](#sql) | 6 | 48/66 (72.7%) |
| [ssl](#ssl) | 1 | 8/11 (72.7%) |
| [streams](#streams) | 3 | 27/33 (81.8%) |
| [synonyms](#synonyms) | 7 | 61/77 (79.2%) |
| [tasks](#tasks) | 3 | 25/33 (75.8%) |
| [text_structure](#text_structure) | 4 | 34/42 (81.0%) |
| [transform](#transform) | 13 | 107/143 (74.8%) |
| [watcher](#watcher) | 13 | 100/130 (76.9%) |
| [xpack](#xpack) | 2 | 18/22 (81.8%) |

## _global

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `bulk` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 0/1 | 1/1 | 1/1 | 8/11 |
| `cancel_reindex` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `clear_scroll` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `close_point_in_time` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `count` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `create` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `delete_by_query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `delete_by_query_rethrottle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `delete_script` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `exists` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | no body | 8/10 |
| `exists_source` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | no body | 8/10 |
| `explain` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `field_caps` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `get_reindex` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `get_script` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `get_script_context` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `get_script_languages` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `get_source` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `health_report` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `index` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `knn_eval` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 0/1 | 1/1 | 1/1 | 2/9 |
| `list_reindex` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `mget` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `msearch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 0/1 | 1/1 | 0/1 | 7/11 |
| `msearch_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 0/1 | 1/1 | 0/1 | 7/11 |
| `mtermvectors` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `open_point_in_time` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ping` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | no body | 0/10 |
| `put_script` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `rank_eval` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `reindex` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `reindex_rethrottle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `render_search_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `scripts_painless_execute` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `scroll` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `search` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `search_mvt` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `search_shards` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `search_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `terms_enum` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `termvectors` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `update` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `update_by_query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `update_by_query_rethrottle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |

Section total: 382/512

Gaps in _global:

- Missing examples: `bulk` (CLI, Java, Go), `cancel_reindex` (CLI, Go), `clear_scroll` (CLI, Go, Response), `close_point_in_time` (CLI, Go), `count` (CLI, Go), `create` (CLI, Go), `delete` (CLI, Go), `delete_by_query` (CLI, Go), `delete_by_query_rethrottle` (CLI, Go, Response), `delete_script` (CLI, Go, Response), `exists` (CLI, Go), `exists_source` (CLI, Go), `explain` (CLI, Go), `field_caps` (CLI, Go), `get` (CLI, Go), `get_reindex` (CLI, Go), `get_script` (CLI, Go, Response), `get_script_context` (CLI, Go, Response), `get_script_languages` (CLI, Go, Response), `get_source` (CLI, Go, Response), `health_report` (CLI, Go, Response), `index` (CLI, Go), `info` (CLI, Go), `knn_eval` (Python, JavaScript, Ruby, PHP, curl, C#, Go), `list_reindex` (CLI, Go), `mget` (CLI, Go, Response), `msearch` (CLI, Java, Go, Response), `msearch_template` (CLI, Java, Go, Response), `mtermvectors` (CLI, Go, Response), `open_point_in_time` (CLI, Go), `ping` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request), `put_script` (CLI, Go, Response), `rank_eval` (CLI, Go, Response), `reindex` (CLI, Go, Response), `reindex_rethrottle` (CLI, Go), `render_search_template` (CLI, Go, Response), `scripts_painless_execute` (CLI, Go), `scroll` (CLI, Go, Response), `search` (CLI, Go), `search_mvt` (CLI, Go), `search_shards` (CLI, Go), `search_template` (CLI, Go, Response), `terms_enum` (CLI, Go), `termvectors` (CLI, Go), `update` (CLI, Go), `update_by_query` (CLI, Go, Response), `update_by_query_rethrottle` (CLI, Go, Response)
- Unsupported by the client, not counted: `knn_eval` (CLI, Java)

## async_search

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `async_search.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `async_search.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `async_search.status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `async_search.submit` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |

Section total: 35/44

Gaps in async_search:

- Missing examples: `async_search.delete` (CLI, Go, Response), `async_search.get` (CLI, Go), `async_search.status` (CLI, Go), `async_search.submit` (CLI, Go)

## cat

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cat.aliases` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.allocation` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.circuit_breaker` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | unsupported | 0/1 | 1/1 | 1/1 | 7/9 |
| `cat.component_templates` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.count` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.fielddata` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.health` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.help` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `cat.indices` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.master` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.ml_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.ml_datafeeds` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.ml_jobs` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.ml_trained_models` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.nodeattrs` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.nodes` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.pending_tasks` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.plugins` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.recovery` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.repositories` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.segments` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.shards` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.snapshots` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.tasks` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.templates` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.thread_pool` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `cat.transforms` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |

Section total: 207/269

Gaps in cat:

- Missing examples: `cat.aliases` (CLI, Go), `cat.allocation` (CLI, Go), `cat.circuit_breaker` (CLI, Go), `cat.component_templates` (CLI, Go), `cat.count` (CLI, Go), `cat.fielddata` (CLI, Go), `cat.health` (CLI, Go), `cat.help` (Python, JavaScript, Ruby, PHP, curl, CLI, Java, Go, Request, Response), `cat.indices` (CLI, Go), `cat.master` (CLI, Go), `cat.ml_data_frame_analytics` (CLI, Go), `cat.ml_datafeeds` (CLI, Go), `cat.ml_jobs` (CLI, Go), `cat.ml_trained_models` (CLI, Go), `cat.nodeattrs` (CLI, Go), `cat.nodes` (CLI, Go), `cat.pending_tasks` (CLI, Go), `cat.plugins` (CLI, Go), `cat.recovery` (CLI, Go), `cat.repositories` (CLI, Go), `cat.segments` (CLI, Go), `cat.shards` (CLI, Go), `cat.snapshots` (CLI, Go), `cat.tasks` (CLI, Go), `cat.templates` (CLI, Go), `cat.thread_pool` (CLI, Go), `cat.transforms` (CLI, Go)
- Unsupported by the client, not counted: `cat.aliases` (C#), `cat.allocation` (C#), `cat.circuit_breaker` (C#, Java), `cat.component_templates` (C#), `cat.count` (C#), `cat.fielddata` (C#), `cat.health` (C#), `cat.help` (C#), `cat.indices` (C#), `cat.master` (C#), `cat.ml_data_frame_analytics` (C#), `cat.ml_datafeeds` (C#), `cat.ml_jobs` (C#), `cat.ml_trained_models` (C#), `cat.nodeattrs` (C#), `cat.nodes` (C#), `cat.pending_tasks` (C#), `cat.plugins` (C#), `cat.recovery` (C#), `cat.repositories` (C#), `cat.segments` (C#), `cat.shards` (C#), `cat.snapshots` (C#), `cat.tasks` (C#), `cat.templates` (C#), `cat.thread_pool` (C#), `cat.transforms` (C#)

## ccr

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ccr.delete_auto_follow_pattern` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ccr.follow` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 0/1 | 1/1 | 1/1 | 8/11 |
| `ccr.follow_info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ccr.follow_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ccr.forget_follower` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ccr.get_auto_follow_pattern` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ccr.pause_auto_follow_pattern` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ccr.pause_follow` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ccr.put_auto_follow_pattern` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ccr.resume_auto_follow_pattern` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ccr.resume_follow` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ccr.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ccr.unfollow` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |

Section total: 116/143

Gaps in ccr:

- Missing examples: `ccr.delete_auto_follow_pattern` (CLI, Go), `ccr.follow` (CLI, C#, Go), `ccr.follow_info` (CLI, Go), `ccr.follow_stats` (CLI, Go), `ccr.forget_follower` (CLI, Go), `ccr.get_auto_follow_pattern` (CLI, Go), `ccr.pause_auto_follow_pattern` (CLI, Go), `ccr.pause_follow` (CLI, Go), `ccr.put_auto_follow_pattern` (CLI, Go), `ccr.resume_auto_follow_pattern` (CLI, Go), `ccr.resume_follow` (CLI, Go), `ccr.stats` (CLI, Go), `ccr.unfollow` (CLI, Go)

## cluster

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cluster.allocation_explain` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `cluster.delete_component_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `cluster.delete_voting_config_exclusions` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | no body | 0/10 |
| `cluster.exists_component_template` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | no body | 0/10 |
| `cluster.get_component_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `cluster.get_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `cluster.health` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `cluster.info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `cluster.pending_tasks` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `cluster.post_voting_config_exclusions` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | no body | 0/10 |
| `cluster.put_component_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `cluster.put_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `cluster.remote_info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 0/1 | 1/1 | 0/1 | 7/11 |
| `cluster.reroute` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 0/1 | 7/10 |
| `cluster.state` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 0/1 | 7/10 |
| `cluster.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |

Section total: 104/171

Gaps in cluster:

- Missing examples: `cluster.allocation_explain` (CLI, Go), `cluster.delete_component_template` (CLI, Go, Response), `cluster.delete_voting_config_exclusions` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request), `cluster.exists_component_template` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request), `cluster.get_component_template` (CLI, Go), `cluster.get_settings` (CLI, Go, Response), `cluster.health` (CLI, Go), `cluster.info` (CLI, Go, Response), `cluster.pending_tasks` (CLI, Go, Response), `cluster.post_voting_config_exclusions` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request), `cluster.put_component_template` (CLI, Go, Response), `cluster.put_settings` (CLI, Go, Response), `cluster.remote_info` (CLI, C#, Go, Response), `cluster.reroute` (CLI, Go, Response), `cluster.state` (CLI, Go, Response), `cluster.stats` (CLI, Go, Response)
- Unsupported by the client, not counted: `cluster.reroute` (C#), `cluster.state` (C#)

## connector

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `connector.check_in` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `connector.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `connector.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 0/1 | 7/10 |
| `connector.list` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 0/1 | 7/10 |
| `connector.post` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `connector.put` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `connector.sync_job_cancel` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 0/1 | 7/10 |
| `connector.sync_job_check_in` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 0/1 | 7/10 |
| `connector.sync_job_claim` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 0/1 | 7/10 |
| `connector.sync_job_delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `connector.sync_job_error` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 0/1 | 7/10 |
| `connector.sync_job_get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 0/1 | 7/10 |
| `connector.sync_job_list` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 0/1 | 7/10 |
| `connector.sync_job_post` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 0/1 | 7/10 |
| `connector.sync_job_update_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 0/1 | 7/10 |
| `connector.update_active_filtering` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `connector.update_api_key_id` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `connector.update_configuration` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `connector.update_error` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `connector.update_features` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `connector.update_filtering` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `connector.update_filtering_validation` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `connector.update_index_name` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `connector.update_name` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `connector.update_native` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `connector.update_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `connector.update_scheduling` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `connector.update_service_type` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `connector.update_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |

Section total: 190/290

Gaps in connector:

- Missing examples: `connector.check_in` (CLI, Go), `connector.delete` (CLI, Go), `connector.get` (CLI, Go, Response), `connector.list` (CLI, Go, Response), `connector.post` (Python, JavaScript, Ruby, PHP, curl, CLI, Java, Go, Request, Response), `connector.put` (CLI, Go), `connector.sync_job_cancel` (CLI, Go, Response), `connector.sync_job_check_in` (CLI, Go, Response), `connector.sync_job_claim` (CLI, Go, Response), `connector.sync_job_delete` (CLI, Go), `connector.sync_job_error` (CLI, Go, Response), `connector.sync_job_get` (CLI, Go, Response), `connector.sync_job_list` (CLI, Go, Response), `connector.sync_job_post` (CLI, Go, Response), `connector.sync_job_update_stats` (CLI, Go, Response), `connector.update_active_filtering` (Python, JavaScript, Ruby, PHP, curl, CLI, Java, Go, Request, Response), `connector.update_api_key_id` (CLI, Go), `connector.update_configuration` (CLI, Go), `connector.update_error` (CLI, Go), `connector.update_features` (CLI, Go), `connector.update_filtering` (CLI, Go), `connector.update_filtering_validation` (Python, JavaScript, Ruby, PHP, curl, CLI, Java, Go, Request, Response), `connector.update_index_name` (CLI, Go), `connector.update_name` (CLI, Go), `connector.update_native` (Python, JavaScript, Ruby, PHP, curl, CLI, Java, Go, Request, Response), `connector.update_pipeline` (CLI, Go), `connector.update_scheduling` (CLI, Go), `connector.update_service_type` (CLI, Go), `connector.update_status` (CLI, Go)
- Unsupported by the client, not counted: `connector.check_in` (C#), `connector.delete` (C#), `connector.get` (C#), `connector.list` (C#), `connector.post` (C#), `connector.put` (C#), `connector.sync_job_cancel` (C#), `connector.sync_job_check_in` (C#), `connector.sync_job_claim` (C#), `connector.sync_job_delete` (C#), `connector.sync_job_error` (C#), `connector.sync_job_get` (C#), `connector.sync_job_list` (C#), `connector.sync_job_post` (C#), `connector.sync_job_update_stats` (C#), `connector.update_active_filtering` (C#), `connector.update_api_key_id` (C#), `connector.update_configuration` (C#), `connector.update_error` (C#), `connector.update_features` (C#), `connector.update_filtering` (C#), `connector.update_filtering_validation` (C#), `connector.update_index_name` (C#), `connector.update_name` (C#), `connector.update_native` (C#), `connector.update_pipeline` (C#), `connector.update_scheduling` (C#), `connector.update_service_type` (C#), `connector.update_status` (C#)

## dangling_indices

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `dangling_indices.delete_dangling_index` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 0/1 | 1/1 | 0/1 | 7/11 |
| `dangling_indices.import_dangling_index` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 0/1 | 1/1 | 1/1 | 8/11 |
| `dangling_indices.list_dangling_indices` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |

Section total: 24/33

Gaps in dangling_indices:

- Missing examples: `dangling_indices.delete_dangling_index` (CLI, C#, Go, Response), `dangling_indices.import_dangling_index` (CLI, C#, Go), `dangling_indices.list_dangling_indices` (CLI, Go)

## encryption

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `encryption.reset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |

Section total: 9/11

Gaps in encryption:

- Missing examples: `encryption.reset` (CLI, Go)

## enrich

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `enrich.delete_policy` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `enrich.execute_policy` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `enrich.get_policy` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `enrich.put_policy` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `enrich.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |

Section total: 40/55

Gaps in enrich:

- Missing examples: `enrich.delete_policy` (CLI, Go, Response), `enrich.execute_policy` (CLI, Go, Response), `enrich.get_policy` (CLI, Go, Response), `enrich.put_policy` (CLI, Go, Response), `enrich.stats` (CLI, Go, Response)

## eql

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `eql.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `eql.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `eql.get_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `eql.search` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |

Section total: 34/44

Gaps in eql:

- Missing examples: `eql.delete` (CLI, Go, Response), `eql.get` (CLI, Go, Response), `eql.get_status` (CLI, Go), `eql.search` (CLI, Go)

## esql

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `esql.async_query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | unsupported | 0/1 | 1/1 | 0/1 | 7/10 |
| `esql.async_query_delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | unsupported | 0/1 | 1/1 | 0/1 | 7/10 |
| `esql.async_query_get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | unsupported | 0/1 | 1/1 | 0/1 | 7/10 |
| `esql.async_query_stop` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | unsupported | 0/1 | 1/1 | 0/1 | 7/10 |
| `esql.delete_data_source` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `esql.delete_dataset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `esql.delete_view` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/1 | 2/11 |
| `esql.get_data_source` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `esql.get_dataset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `esql.get_query` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `esql.get_view` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/1 | 2/11 |
| `esql.list_queries` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `esql.put_data_source` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `esql.put_dataset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `esql.put_view` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/1 | 2/11 |
| `esql.query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |

Section total: 96/172

Gaps in esql:

- Missing examples: `esql.async_query` (CLI, Go, Response), `esql.async_query_delete` (CLI, Go, Response), `esql.async_query_get` (CLI, Go, Response), `esql.async_query_stop` (CLI, Go, Response), `esql.delete_data_source` (CLI, Go), `esql.delete_dataset` (CLI, Go), `esql.delete_view` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go), `esql.get_data_source` (CLI, Go), `esql.get_dataset` (CLI, Go), `esql.get_query` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `esql.get_view` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go), `esql.list_queries` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `esql.put_data_source` (CLI, Go), `esql.put_dataset` (CLI, Go), `esql.put_view` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go), `esql.query` (CLI, Go, Response)
- Unsupported by the client, not counted: `esql.async_query` (Java), `esql.async_query_delete` (Java), `esql.async_query_get` (Java), `esql.async_query_stop` (Java)

## features

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `features.get_features` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `features.reset_features` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |

Section total: 18/22

Gaps in features:

- Missing examples: `features.get_features` (CLI, Go), `features.reset_features` (CLI, Go)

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
| `graph.explore` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |

Section total: 8/11

Gaps in graph:

- Missing examples: `graph.explore` (CLI, Go, Response)

## ilm

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ilm.delete_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ilm.explain_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 0/1 | 1/1 | 1/1 | 8/11 |
| `ilm.get_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ilm.get_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ilm.migrate_to_data_tiers` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ilm.move_to_step` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ilm.put_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ilm.remove_policy` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ilm.retry` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ilm.start` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ilm.stop` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |

Section total: 97/121

Gaps in ilm:

- Missing examples: `ilm.delete_lifecycle` (CLI, Go), `ilm.explain_lifecycle` (CLI, C#, Go), `ilm.get_lifecycle` (CLI, Go), `ilm.get_status` (CLI, Go), `ilm.migrate_to_data_tiers` (CLI, Go), `ilm.move_to_step` (CLI, Go), `ilm.put_lifecycle` (CLI, Go), `ilm.remove_policy` (CLI, Go), `ilm.retry` (CLI, Go, Response), `ilm.start` (CLI, Go), `ilm.stop` (CLI, Go)

## indices

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `indices.add_block` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 0/1 | 1/1 | 1/1 | 8/11 |
| `indices.analyze` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.cancel_migrate_reindex` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.clear_cache` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.clone` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.close` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.create` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.create_data_stream` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.create_from` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.data_streams_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.delete_alias` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.delete_data_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.delete_data_stream` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.delete_data_stream_options` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/11 |
| `indices.delete_index_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.delete_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.disk_usage` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.downsample` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.exists` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | no body | 8/10 |
| `indices.exists_alias` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | no body | 8/10 |
| `indices.exists_index_template` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | no body | 0/10 |
| `indices.exists_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | no body | 8/10 |
| `indices.explain_data_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.field_usage_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.flush` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.forcemerge` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.get_alias` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.get_data_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.get_data_lifecycle_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.get_data_stream` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.get_data_stream_mappings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.get_data_stream_options` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `indices.get_data_stream_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.get_field_mapping` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.get_index_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.get_mapping` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.get_migrate_reindex_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.get_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.get_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.migrate_reindex` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.migrate_to_data_stream` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.modify_data_stream` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.open` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.promote_data_stream` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.put_alias` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.put_data_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.put_data_stream_mappings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.put_data_stream_options` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `indices.put_data_stream_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.put_index_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.put_mapping` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.put_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.put_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.recovery` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.refresh` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.reload_search_analyzers` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.remove_block` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.resolve_cluster` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.resolve_index` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.rollover` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.segments` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.shard_stores` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.shrink` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.simulate_index_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 0/1 | 1/1 | 1/1 | 8/11 |
| `indices.simulate_template` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.split` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `indices.update_aliases` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `indices.validate_query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |

Section total: 565/777

Gaps in indices:

- Missing examples: `indices.add_block` (CLI, C#, Go), `indices.analyze` (CLI, Go), `indices.cancel_migrate_reindex` (CLI, Go, Response), `indices.clear_cache` (CLI, Go, Response), `indices.clone` (CLI, Go, Response), `indices.close` (CLI, Go), `indices.create` (CLI, Go, Response), `indices.create_data_stream` (CLI, Go, Response), `indices.create_from` (CLI, Go, Response), `indices.data_streams_stats` (CLI, Go), `indices.delete` (CLI, Go, Response), `indices.delete_alias` (CLI, Go, Response), `indices.delete_data_lifecycle` (CLI, Go), `indices.delete_data_stream` (CLI, Go, Response), `indices.delete_data_stream_options` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request), `indices.delete_index_template` (CLI, Go, Response), `indices.delete_template` (CLI, Go, Response), `indices.disk_usage` (CLI, Go), `indices.downsample` (CLI, Go, Response), `indices.exists` (CLI, Go), `indices.exists_alias` (CLI, Go), `indices.exists_index_template` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request), `indices.exists_template` (CLI, Go), `indices.explain_data_lifecycle` (CLI, Go), `indices.field_usage_stats` (CLI, Go), `indices.flush` (CLI, Go, Response), `indices.forcemerge` (CLI, Go, Response), `indices.get` (CLI, Go, Response), `indices.get_alias` (CLI, Go, Response), `indices.get_data_lifecycle` (CLI, Go), `indices.get_data_lifecycle_stats` (CLI, Go), `indices.get_data_stream` (CLI, Go), `indices.get_data_stream_mappings` (CLI, Go), `indices.get_data_stream_options` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `indices.get_data_stream_settings` (CLI, Go), `indices.get_field_mapping` (CLI, Go), `indices.get_index_template` (CLI, Go), `indices.get_mapping` (CLI, Go, Response), `indices.get_migrate_reindex_status` (CLI, Go, Response), `indices.get_settings` (CLI, Go, Response), `indices.get_template` (CLI, Go, Response), `indices.migrate_reindex` (CLI, Go, Response), `indices.migrate_to_data_stream` (CLI, Go, Response), `indices.modify_data_stream` (CLI, Go, Response), `indices.open` (CLI, Go), `indices.promote_data_stream` (CLI, Go, Response), `indices.put_alias` (CLI, Go, Response), `indices.put_data_lifecycle` (CLI, Go), `indices.put_data_stream_mappings` (CLI, Go), `indices.put_data_stream_options` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `indices.put_data_stream_settings` (CLI, Go), `indices.put_index_template` (CLI, Go, Response), `indices.put_mapping` (CLI, Go, Response), `indices.put_settings` (CLI, Go, Response), `indices.put_template` (CLI, Go, Response), `indices.recovery` (CLI, Go), `indices.refresh` (CLI, Go, Response), `indices.reload_search_analyzers` (CLI, Go), `indices.remove_block` (CLI, Go), `indices.resolve_cluster` (CLI, Go), `indices.resolve_index` (CLI, Go), `indices.rollover` (CLI, Go), `indices.segments` (CLI, Go), `indices.shard_stores` (CLI, Go), `indices.shrink` (CLI, Go, Response), `indices.simulate_index_template` (CLI, C#, Go), `indices.simulate_template` (CLI, Go), `indices.split` (CLI, Go, Response), `indices.stats` (CLI, Go, Response), `indices.update_aliases` (CLI, Go), `indices.validate_query` (CLI, Go, Response)

## inference

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `inference.chat_completion` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | unsupported | unsupported | 0/1 | 1/1 | 1/1 | 2/8 |
| `inference.chat_completion_streaming` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | unsupported | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/10 |
| `inference.chat_completion_unified` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `inference.completion` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `inference.decision` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 0/1 | 1/1 | 1/1 | 2/9 |
| `inference.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.delete_region_policy` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/11 |
| `inference.document_extraction` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 0/1 | 1/1 | 1/1 | 2/9 |
| `inference.embedding` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `inference.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.get_region_policy` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/11 |
| `inference.inference` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `inference.put` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.put_ai21` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.put_alibabacloud` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.put_amazonbedrock` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.put_amazonsagemaker` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.put_anthropic` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.put_azureaistudio` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.put_azureopenai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `inference.put_cohere` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.put_contextualai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.put_custom` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.put_deepseek` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `inference.put_elasticsearch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `inference.put_elser` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `inference.put_fireworksai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `inference.put_googleaistudio` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.put_googlevertexai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.put_groq` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.put_hugging_face` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.put_jinaai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `inference.put_llama` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.put_mistral` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.put_nvidia` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `inference.put_openai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.put_openshift_ai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `inference.put_region_policy` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `inference.put_voyageai` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.put_watsonx` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.rerank` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `inference.sparse_embedding` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `inference.stream_completion` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `inference.text_embedding` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `inference.update` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |

Section total: 318/487

Gaps in inference:

- Missing examples: `inference.chat_completion` (Python, JavaScript, Ruby, PHP, curl, Go), `inference.chat_completion_streaming` (Go), `inference.chat_completion_unified` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `inference.completion` (CLI, Go), `inference.decision` (Python, JavaScript, Ruby, PHP, curl, C#, Go), `inference.delete` (CLI, Go, Response), `inference.delete_region_policy` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request), `inference.document_extraction` (Python, JavaScript, Ruby, PHP, curl, C#, Go), `inference.embedding` (CLI, Go), `inference.get` (CLI, Go, Response), `inference.get_region_policy` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request), `inference.inference` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `inference.put` (CLI, Go, Response), `inference.put_ai21` (CLI, Go, Response), `inference.put_alibabacloud` (CLI, Go, Response), `inference.put_amazonbedrock` (CLI, Go, Response), `inference.put_amazonsagemaker` (CLI, Go, Response), `inference.put_anthropic` (CLI, Go, Response), `inference.put_azureaistudio` (CLI, Go, Response), `inference.put_azureopenai` (CLI, Go), `inference.put_cohere` (CLI, Go, Response), `inference.put_contextualai` (CLI, Go, Response), `inference.put_custom` (CLI, Go, Response), `inference.put_deepseek` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `inference.put_elasticsearch` (CLI, Go), `inference.put_elser` (CLI, Go), `inference.put_fireworksai` (CLI, Go), `inference.put_googleaistudio` (CLI, Go, Response), `inference.put_googlevertexai` (CLI, Go, Response), `inference.put_groq` (CLI, Go, Response), `inference.put_hugging_face` (CLI, Go, Response), `inference.put_jinaai` (CLI, Go), `inference.put_llama` (CLI, Go, Response), `inference.put_mistral` (CLI, Go, Response), `inference.put_nvidia` (CLI, Go), `inference.put_openai` (CLI, Go, Response), `inference.put_openshift_ai` (CLI, Go), `inference.put_region_policy` (CLI, Go), `inference.put_voyageai` (CLI, Go, Response), `inference.put_watsonx` (CLI, Go, Response), `inference.rerank` (CLI, Go), `inference.sparse_embedding` (CLI, Go), `inference.stream_completion` (CLI, Go, Response), `inference.text_embedding` (CLI, Go), `inference.update` (CLI, Go, Response)
- Unsupported by the client, not counted: `inference.chat_completion` (CLI, C#, Java), `inference.chat_completion_streaming` (CLI), `inference.decision` (CLI, Java), `inference.document_extraction` (CLI, Java)

## ingest

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ingest.delete_geoip_database` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `ingest.delete_ip_location_database` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ingest.delete_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ingest.geo_ip_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ingest.get_geoip_database` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `ingest.get_ip_location_database` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ingest.get_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ingest.processor_grok` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ingest.put_geoip_database` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `ingest.put_ip_location_database` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ingest.put_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ingest.simulate` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |

Section total: 74/132

Gaps in ingest:

- Missing examples: `ingest.delete_geoip_database` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `ingest.delete_ip_location_database` (CLI, Go, Response), `ingest.delete_pipeline` (CLI, Go, Response), `ingest.geo_ip_stats` (CLI, Go, Response), `ingest.get_geoip_database` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `ingest.get_ip_location_database` (CLI, Go, Response), `ingest.get_pipeline` (CLI, Go), `ingest.processor_grok` (CLI, Go, Response), `ingest.put_geoip_database` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `ingest.put_ip_location_database` (CLI, Go, Response), `ingest.put_pipeline` (CLI, Go, Response), `ingest.simulate` (CLI, Go)

## license

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `license.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `license.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `license.get_basic_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `license.get_trial_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `license.post` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `license.post_start_basic` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `license.post_start_trial` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |

Section total: 62/77

Gaps in license:

- Missing examples: `license.delete` (CLI, Go, Response), `license.get` (CLI, Go), `license.get_basic_status` (CLI, Go), `license.get_trial_status` (CLI, Go), `license.post` (CLI, Go), `license.post_start_basic` (CLI, Go), `license.post_start_trial` (CLI, Go)

## logstash

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `logstash.delete_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | no body | 7/9 |
| `logstash.get_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `logstash.put_pipeline` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | no body | 7/9 |

Section total: 22/28

Gaps in logstash:

- Missing examples: `logstash.delete_pipeline` (CLI, Go), `logstash.get_pipeline` (CLI, Go), `logstash.put_pipeline` (CLI, Go)
- Unsupported by the client, not counted: `logstash.delete_pipeline` (C#), `logstash.get_pipeline` (C#), `logstash.put_pipeline` (C#)

## migration

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `migration.deprecations` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `migration.get_feature_upgrade_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `migration.post_feature_upgrade` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |

Section total: 24/30

Gaps in migration:

- Missing examples: `migration.deprecations` (CLI, Go), `migration.get_feature_upgrade_status` (CLI, Go), `migration.post_feature_upgrade` (CLI, Go)
- Unsupported by the client, not counted: `migration.deprecations` (C#), `migration.get_feature_upgrade_status` (C#), `migration.post_feature_upgrade` (C#)

## ml

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ml.clear_trained_model_deployment_cache` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ml.close_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ml.delete_calendar` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ml.delete_calendar_event` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ml.delete_calendar_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ml.delete_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ml.delete_datafeed` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ml.delete_expired_data` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ml.delete_filter` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ml.delete_forecast` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ml.delete_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ml.delete_model_snapshot` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ml.delete_trained_model` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ml.delete_trained_model_alias` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ml.estimate_model_memory` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ml.evaluate_data_frame` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ml.explain_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ml.flush_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.forecast` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.get_buckets` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.get_calendar_events` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.get_calendars` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.get_categories` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.get_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.get_data_frame_analytics_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.get_datafeed_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.get_datafeeds` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.get_filters` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.get_influencers` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.get_job_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.get_jobs` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.get_memory_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.get_model_snapshot_upgrade_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.get_model_snapshots` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.get_overall_buckets` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.get_records` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.get_trained_models` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.get_trained_models_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.infer_trained_model` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.open_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ml.post_calendar_events` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.post_data` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | 0/1 | 0/1 | 0/1 | 0/10 |
| `ml.preview_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.preview_datafeed` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 0/1 | 1/1 | 0/1 | 7/11 |
| `ml.put_calendar` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.put_calendar_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.put_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.put_datafeed` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.put_filter` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.put_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `ml.put_trained_model` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `ml.put_trained_model_alias` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.put_trained_model_definition_part` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.put_trained_model_vocabulary` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.reset_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.revert_model_snapshot` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.set_upgrade_mode` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.start_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.start_datafeed` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.start_trained_model_deployment` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.stop_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.stop_datafeed` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.stop_trained_model_deployment` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.update_data_frame_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.update_datafeed` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.update_filter` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.update_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 0/1 | 1/1 | 0/1 | 7/11 |
| `ml.update_model_snapshot` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.update_trained_model_deployment` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `ml.upgrade_job_snapshot` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |

Section total: 569/780

Gaps in ml:

- Missing examples: `ml.clear_trained_model_deployment_cache` (CLI, Go), `ml.close_job` (CLI, Go), `ml.delete_calendar` (CLI, Go), `ml.delete_calendar_event` (CLI, Go), `ml.delete_calendar_job` (CLI, Go), `ml.delete_data_frame_analytics` (CLI, Go), `ml.delete_datafeed` (CLI, Go), `ml.delete_expired_data` (CLI, Go), `ml.delete_filter` (CLI, Go), `ml.delete_forecast` (CLI, Go), `ml.delete_job` (CLI, Go), `ml.delete_model_snapshot` (CLI, Go), `ml.delete_trained_model` (CLI, Go), `ml.delete_trained_model_alias` (CLI, Go), `ml.estimate_model_memory` (CLI, Go), `ml.evaluate_data_frame` (CLI, Go), `ml.explain_data_frame_analytics` (CLI, Go), `ml.flush_job` (CLI, Go, Response), `ml.forecast` (CLI, Go, Response), `ml.get_buckets` (CLI, Go, Response), `ml.get_calendar_events` (CLI, Go, Response), `ml.get_calendars` (CLI, Go, Response), `ml.get_categories` (CLI, Go, Response), `ml.get_data_frame_analytics` (CLI, Go, Response), `ml.get_data_frame_analytics_stats` (CLI, Go, Response), `ml.get_datafeed_stats` (CLI, Go, Response), `ml.get_datafeeds` (CLI, Go, Response), `ml.get_filters` (CLI, Go, Response), `ml.get_influencers` (CLI, Go, Response), `ml.get_job_stats` (CLI, Go, Response), `ml.get_jobs` (CLI, Go, Response), `ml.get_memory_stats` (CLI, Go, Response), `ml.get_model_snapshot_upgrade_stats` (CLI, Go, Response), `ml.get_model_snapshots` (CLI, Go, Response), `ml.get_overall_buckets` (CLI, Go, Response), `ml.get_records` (CLI, Go, Response), `ml.get_trained_models` (CLI, Go, Response), `ml.get_trained_models_stats` (CLI, Go, Response), `ml.infer_trained_model` (CLI, Go, Response), `ml.info` (CLI, Go, Response), `ml.open_job` (CLI, Go), `ml.post_calendar_events` (CLI, Go, Response), `ml.post_data` (Python, JavaScript, Ruby, PHP, curl, CLI, Java, Go, Request, Response), `ml.preview_data_frame_analytics` (CLI, Go, Response), `ml.preview_datafeed` (CLI, C#, Go, Response), `ml.put_calendar` (CLI, Go, Response), `ml.put_calendar_job` (CLI, Go, Response), `ml.put_data_frame_analytics` (CLI, Go, Response), `ml.put_datafeed` (CLI, Go, Response), `ml.put_filter` (CLI, Go, Response), `ml.put_job` (CLI, Go), `ml.put_trained_model` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `ml.put_trained_model_alias` (CLI, Go, Response), `ml.put_trained_model_definition_part` (CLI, Go, Response), `ml.put_trained_model_vocabulary` (CLI, Go, Response), `ml.reset_job` (CLI, Go, Response), `ml.revert_model_snapshot` (CLI, Go, Response), `ml.set_upgrade_mode` (CLI, Go, Response), `ml.start_data_frame_analytics` (CLI, Go, Response), `ml.start_datafeed` (CLI, Go, Response), `ml.start_trained_model_deployment` (CLI, Go, Response), `ml.stop_data_frame_analytics` (CLI, Go, Response), `ml.stop_datafeed` (CLI, Go, Response), `ml.stop_trained_model_deployment` (CLI, Go, Response), `ml.update_data_frame_analytics` (CLI, Go, Response), `ml.update_datafeed` (CLI, Go, Response), `ml.update_filter` (CLI, Go, Response), `ml.update_job` (CLI, C#, Go, Response), `ml.update_model_snapshot` (CLI, Go, Response), `ml.update_trained_model_deployment` (CLI, Go, Response), `ml.upgrade_job_snapshot` (CLI, Go, Response)
- Unsupported by the client, not counted: `ml.post_data` (C#)

## nodes

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `nodes.clear_repositories_metering_archive` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `nodes.get_repositories_metering_info` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `nodes.hot_threads` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `nodes.info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `nodes.reload_secure_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `nodes.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `nodes.usage` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |

Section total: 42/77

Gaps in nodes:

- Missing examples: `nodes.clear_repositories_metering_archive` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `nodes.get_repositories_metering_info` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `nodes.hot_threads` (CLI, Go, Response), `nodes.info` (CLI, Go), `nodes.reload_secure_settings` (CLI, Go), `nodes.stats` (CLI, Go, Response), `nodes.usage` (CLI, Go, Response)

## project

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `project.create_many_routing` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `project.create_routing` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `project.delete_routing` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `project.get_many_routing` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `project.get_routing` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `project.tags` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |

Section total: 54/66

Gaps in project:

- Missing examples: `project.create_many_routing` (CLI, Go), `project.create_routing` (CLI, Go), `project.delete_routing` (CLI, Go), `project.get_many_routing` (CLI, Go), `project.get_routing` (CLI, Go), `project.tags` (CLI, Go)

## prometheus

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `prometheus.label_values` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 0/1 | 1/1 | 1/1 | 2/9 |
| `prometheus.labels` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 0/1 | 1/1 | 1/1 | 2/9 |
| `prometheus.metadata` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 0/1 | 1/1 | 1/1 | 2/9 |
| `prometheus.query` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 0/1 | 1/1 | 1/1 | 2/9 |
| `prometheus.query_exemplars` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | unsupported | unsupported | 0/1 | 1/1 | 1/1 | 2/8 |
| `prometheus.query_range` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 0/1 | 1/1 | 1/1 | 2/9 |
| `prometheus.remote_write` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | unsupported | unsupported | 0/1 | 0/1 | no body | 0/7 |
| `prometheus.series` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 0/1 | 1/1 | 1/1 | 2/9 |
| `prometheus.status_buildinfo` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 0/1 | 1/1 | 1/1 | 2/9 |

Section total: 16/78

Gaps in prometheus:

- Missing examples: `prometheus.label_values` (Python, JavaScript, Ruby, PHP, curl, C#, Go), `prometheus.labels` (Python, JavaScript, Ruby, PHP, curl, C#, Go), `prometheus.metadata` (Python, JavaScript, Ruby, PHP, curl, C#, Go), `prometheus.query` (Python, JavaScript, Ruby, PHP, curl, C#, Go), `prometheus.query_exemplars` (Python, JavaScript, Ruby, PHP, curl, Go), `prometheus.query_range` (Python, JavaScript, Ruby, PHP, curl, C#, Go), `prometheus.remote_write` (Python, JavaScript, Ruby, PHP, curl, Go, Request), `prometheus.series` (Python, JavaScript, Ruby, PHP, curl, C#, Go), `prometheus.status_buildinfo` (Python, JavaScript, Ruby, PHP, curl, C#, Go)
- Unsupported by the client, not counted: `prometheus.label_values` (CLI, Java), `prometheus.labels` (CLI, Java), `prometheus.metadata` (CLI, Java), `prometheus.query` (CLI, Java), `prometheus.query_exemplars` (CLI, C#, Java), `prometheus.query_range` (CLI, Java), `prometheus.remote_write` (CLI, C#, Java), `prometheus.series` (CLI, Java), `prometheus.status_buildinfo` (CLI, Java)

## query_rules

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `query_rules.delete_rule` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `query_rules.delete_ruleset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `query_rules.get_rule` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `query_rules.get_ruleset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `query_rules.list_rulesets` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `query_rules.put_rule` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `query_rules.put_ruleset` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `query_rules.test` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |

Section total: 68/88

Gaps in query_rules:

- Missing examples: `query_rules.delete_rule` (CLI, Go, Response), `query_rules.delete_ruleset` (CLI, Go, Response), `query_rules.get_rule` (CLI, Go), `query_rules.get_ruleset` (CLI, Go), `query_rules.list_rulesets` (CLI, Go), `query_rules.put_rule` (CLI, Go, Response), `query_rules.put_ruleset` (CLI, Go, Response), `query_rules.test` (CLI, Go)

## rollup

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `rollup.delete_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `rollup.get_jobs` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `rollup.get_rollup_caps` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `rollup.get_rollup_index_caps` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `rollup.put_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `rollup.rollup_search` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `rollup.start_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `rollup.stop_job` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |

Section total: 71/88

Gaps in rollup:

- Missing examples: `rollup.delete_job` (CLI, Go), `rollup.get_jobs` (CLI, Go), `rollup.get_rollup_caps` (CLI, Go), `rollup.get_rollup_index_caps` (CLI, Go), `rollup.put_job` (CLI, Go), `rollup.rollup_search` (CLI, Go), `rollup.start_job` (CLI, Go), `rollup.stop_job` (CLI, Go, Response)

## search_application

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `search_application.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `search_application.delete_behavioral_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `search_application.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `search_application.get_behavioral_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `search_application.list` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `search_application.post_behavioral_analytics_event` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `search_application.put` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 0/1 | 1/1 | 0/1 | 7/11 |
| `search_application.put_behavioral_analytics` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `search_application.render_query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `search_application.search` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |

Section total: 83/110

Gaps in search_application:

- Missing examples: `search_application.delete` (CLI, Go, Response), `search_application.delete_behavioral_analytics` (CLI, Go, Response), `search_application.get` (CLI, Go), `search_application.get_behavioral_analytics` (CLI, Go), `search_application.list` (CLI, Go), `search_application.post_behavioral_analytics_event` (CLI, Go, Response), `search_application.put` (CLI, C#, Go, Response), `search_application.put_behavioral_analytics` (CLI, Go, Response), `search_application.render_query` (CLI, Go), `search_application.search` (CLI, Go, Response)

## searchable_snapshots

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `searchable_snapshots.cache_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `searchable_snapshots.clear_cache` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `searchable_snapshots.mount` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `searchable_snapshots.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |

Section total: 33/44

Gaps in searchable_snapshots:

- Missing examples: `searchable_snapshots.cache_stats` (CLI, Go), `searchable_snapshots.clear_cache` (CLI, Go, Response), `searchable_snapshots.mount` (CLI, Go, Response), `searchable_snapshots.stats` (CLI, Go, Response)

## security

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `security.activate_user_profile` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.authenticate` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.bulk_delete_role` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.bulk_put_role` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.bulk_update_api_keys` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.change_password` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `security.clear_api_key_cache` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `security.clear_cached_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `security.clear_cached_realms` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `security.clear_cached_roles` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `security.clear_cached_service_tokens` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `security.clone_api_key` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `security.create_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.create_cross_cluster_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.create_service_token` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.delegate_pki` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.delete_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.delete_role` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.delete_role_mapping` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.delete_service_token` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.delete_user` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.delete_user_managed_service_account` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 0/1 | 1/1 | 1/1 | 2/9 |
| `security.disable_user` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `security.disable_user_profile` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `security.enable_user` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `security.enable_user_profile` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `security.enroll_kibana` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.enroll_node` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/11 |
| `security.get_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.get_builtin_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.get_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.get_role` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.get_role_mapping` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.get_service_accounts` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.get_service_credentials` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.get_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `security.get_stats` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 1/1 | 1/11 |
| `security.get_token` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.get_user` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.get_user_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.get_user_profile` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.grant_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `security.has_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.has_privileges_user_profile` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.invalidate_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.invalidate_token` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.oidc_authenticate` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.oidc_logout` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.oidc_prepare_authentication` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.put_privileges` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.put_role` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.put_role_mapping` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.put_user` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.put_user_managed_service_account` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | unsupported | 0/1 | unsupported | 0/1 | 1/1 | 1/1 | 2/9 |
| `security.query_api_keys` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.query_role` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.query_user` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.saml_authenticate` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.saml_complete_logout` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | no body | 8/10 |
| `security.saml_invalidate` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.saml_logout` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.saml_prepare_authentication` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.saml_service_provider_metadata` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.suggest_user_profiles` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.update_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.update_cross_cluster_api_key` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `security.update_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `security.update_user_profile_data` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |

Section total: 559/743

Gaps in security:

- Missing examples: `security.activate_user_profile` (CLI, Go), `security.authenticate` (CLI, Go), `security.bulk_delete_role` (CLI, Go), `security.bulk_put_role` (CLI, Go), `security.bulk_update_api_keys` (CLI, Go), `security.change_password` (CLI, Go, Response), `security.clear_api_key_cache` (CLI, Go, Response), `security.clear_cached_privileges` (CLI, Go, Response), `security.clear_cached_realms` (CLI, Go, Response), `security.clear_cached_roles` (CLI, Go, Response), `security.clear_cached_service_tokens` (CLI, Go, Response), `security.clone_api_key` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `security.create_api_key` (CLI, Go), `security.create_cross_cluster_api_key` (CLI, Go), `security.create_service_token` (CLI, Go), `security.delegate_pki` (CLI, Go), `security.delete_privileges` (CLI, Go), `security.delete_role` (CLI, Go), `security.delete_role_mapping` (CLI, Go), `security.delete_service_token` (CLI, Go), `security.delete_user` (CLI, Go), `security.delete_user_managed_service_account` (Python, JavaScript, Ruby, PHP, curl, C#, Go), `security.disable_user` (CLI, Go, Response), `security.disable_user_profile` (CLI, Go, Response), `security.enable_user` (CLI, Go, Response), `security.enable_user_profile` (CLI, Go, Response), `security.enroll_kibana` (CLI, Go), `security.enroll_node` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request), `security.get_api_key` (CLI, Go), `security.get_builtin_privileges` (CLI, Go), `security.get_privileges` (CLI, Go), `security.get_role` (CLI, Go), `security.get_role_mapping` (CLI, Go), `security.get_service_accounts` (CLI, Go), `security.get_service_credentials` (CLI, Go), `security.get_settings` (CLI, Go, Response), `security.get_stats` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request), `security.get_token` (CLI, Go), `security.get_user` (CLI, Go), `security.get_user_privileges` (CLI, Go), `security.get_user_profile` (CLI, Go), `security.grant_api_key` (CLI, Go, Response), `security.has_privileges` (CLI, Go), `security.has_privileges_user_profile` (CLI, Go), `security.invalidate_api_key` (CLI, Go), `security.invalidate_token` (CLI, Go), `security.oidc_authenticate` (CLI, Go), `security.oidc_logout` (CLI, Go), `security.oidc_prepare_authentication` (CLI, Go), `security.put_privileges` (CLI, Go), `security.put_role` (CLI, Go), `security.put_role_mapping` (CLI, Go), `security.put_user` (CLI, Go), `security.put_user_managed_service_account` (Python, JavaScript, Ruby, PHP, curl, C#, Go), `security.query_api_keys` (CLI, Go), `security.query_role` (CLI, Go), `security.query_user` (CLI, Go), `security.saml_authenticate` (CLI, Go), `security.saml_complete_logout` (CLI, Go), `security.saml_invalidate` (CLI, Go), `security.saml_logout` (CLI, Go), `security.saml_prepare_authentication` (CLI, Go), `security.saml_service_provider_metadata` (CLI, Go), `security.suggest_user_profiles` (CLI, Go), `security.update_api_key` (CLI, Go), `security.update_cross_cluster_api_key` (CLI, Go), `security.update_settings` (CLI, Go, Response), `security.update_user_profile_data` (CLI, Go)
- Unsupported by the client, not counted: `security.delete_user_managed_service_account` (CLI, Java), `security.put_user_managed_service_account` (CLI, Java)

## simulate

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `simulate.ingest` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |

Section total: 9/11

Gaps in simulate:

- Missing examples: `simulate.ingest` (CLI, Go)

## slm

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `slm.delete_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `slm.execute_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `slm.execute_retention` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `slm.get_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `slm.get_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `slm.get_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `slm.put_lifecycle` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `slm.start` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `slm.stop` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |

Section total: 69/99

Gaps in slm:

- Missing examples: `slm.delete_lifecycle` (CLI, Go, Response), `slm.execute_lifecycle` (CLI, Go), `slm.execute_retention` (CLI, Go, Response), `slm.get_lifecycle` (CLI, Go), `slm.get_stats` (CLI, Go), `slm.get_status` (CLI, Go), `slm.put_lifecycle` (CLI, Go, Response), `slm.start` (CLI, Go), `slm.stop` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response)

## snapshot

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `snapshot.cleanup_repository` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `snapshot.clone` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `snapshot.create` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `snapshot.create_repository` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `snapshot.delete` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `snapshot.delete_repository` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `snapshot.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `snapshot.get_repository` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `snapshot.repository_analyze` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `snapshot.repository_verify_integrity` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `snapshot.restore` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `snapshot.status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `snapshot.verify_repository` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |

Section total: 110/143

Gaps in snapshot:

- Missing examples: `snapshot.cleanup_repository` (CLI, Go), `snapshot.clone` (CLI, Go, Response), `snapshot.create` (CLI, Go), `snapshot.create_repository` (CLI, Go, Response), `snapshot.delete` (CLI, Go), `snapshot.delete_repository` (CLI, Go, Response), `snapshot.get` (CLI, Go), `snapshot.get_repository` (CLI, Go), `snapshot.repository_analyze` (CLI, Go, Response), `snapshot.repository_verify_integrity` (CLI, Go, Response), `snapshot.restore` (CLI, Go, Response), `snapshot.status` (CLI, Go), `snapshot.verify_repository` (CLI, Go, Response)

## sql

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `sql.clear_cursor` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `sql.delete_async` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `sql.get_async` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `sql.get_async_status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `sql.query` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `sql.translate` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |

Section total: 48/66

Gaps in sql:

- Missing examples: `sql.clear_cursor` (CLI, Go, Response), `sql.delete_async` (CLI, Go, Response), `sql.get_async` (CLI, Go, Response), `sql.get_async_status` (CLI, Go, Response), `sql.query` (CLI, Go, Response), `sql.translate` (CLI, Go, Response)

## ssl

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ssl.certificates` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 0/1 | 1/1 | 1/1 | 8/11 |

Section total: 8/11

Gaps in ssl:

- Missing examples: `ssl.certificates` (CLI, C#, Go)

## streams

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `streams.logs_disable` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `streams.logs_enable` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `streams.status` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |

Section total: 27/33

Gaps in streams:

- Missing examples: `streams.logs_disable` (CLI, Go), `streams.logs_enable` (CLI, Go), `streams.status` (CLI, Go)

## synonyms

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `synonyms.delete_synonym` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `synonyms.delete_synonym_rule` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `synonyms.get_synonym` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `synonyms.get_synonym_rule` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `synonyms.get_synonyms_sets` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `synonyms.put_synonym` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `synonyms.put_synonym_rule` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |

Section total: 61/77

Gaps in synonyms:

- Missing examples: `synonyms.delete_synonym` (CLI, Go, Response), `synonyms.delete_synonym_rule` (CLI, Go), `synonyms.get_synonym` (CLI, Go), `synonyms.get_synonym_rule` (CLI, Go), `synonyms.get_synonyms_sets` (CLI, Go), `synonyms.put_synonym` (CLI, Go, Response), `synonyms.put_synonym_rule` (CLI, Go)

## tasks

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `tasks.cancel` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 0/1 | 1/1 | 0/1 | 1/1 | 0/1 | 7/11 |
| `tasks.get` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `tasks.list` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |

Section total: 25/33

Gaps in tasks:

- Missing examples: `tasks.cancel` (CLI, C#, Go, Response), `tasks.get` (CLI, Go), `tasks.list` (CLI, Go)

## text_structure

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `text_structure.find_field_structure` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `text_structure.find_message_structure` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `text_structure.find_structure` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | unsupported | 0/1 | 1/1 | 1/1 | 7/9 |
| `text_structure.test_grok_pattern` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |

Section total: 34/42

Gaps in text_structure:

- Missing examples: `text_structure.find_field_structure` (CLI, Go), `text_structure.find_message_structure` (CLI, Go), `text_structure.find_structure` (CLI, Go), `text_structure.test_grok_pattern` (CLI, Go)
- Unsupported by the client, not counted: `text_structure.find_structure` (C#, Java)

## transform

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `transform.delete_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `transform.get_node_stats` | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/1 | 0/11 |
| `transform.get_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `transform.get_transform_stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `transform.preview_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `transform.put_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `transform.reset_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `transform.schedule_now_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `transform.set_upgrade_mode` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 0/1 | 8/11 |
| `transform.start_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `transform.stop_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `transform.update_transform` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `transform.upgrade_transforms` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |

Section total: 107/143

Gaps in transform:

- Missing examples: `transform.delete_transform` (CLI, Go), `transform.get_node_stats` (Python, JavaScript, Ruby, PHP, curl, CLI, C#, Java, Go, Request, Response), `transform.get_transform` (CLI, Go), `transform.get_transform_stats` (CLI, Go), `transform.preview_transform` (CLI, Go), `transform.put_transform` (CLI, Go), `transform.reset_transform` (CLI, Go), `transform.schedule_now_transform` (CLI, Go), `transform.set_upgrade_mode` (CLI, Go, Response), `transform.start_transform` (CLI, Go), `transform.stop_transform` (CLI, Go), `transform.update_transform` (CLI, Go), `transform.upgrade_transforms` (CLI, Go)

## watcher

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `watcher.ack_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `watcher.activate_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 0/1 | 7/10 |
| `watcher.deactivate_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 0/1 | 7/10 |
| `watcher.delete_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `watcher.execute_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `watcher.get_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `watcher.get_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `watcher.put_watch` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 0/1 | 7/10 |
| `watcher.query_watches` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `watcher.start` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `watcher.stats` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `watcher.stop` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 1/1 | 8/10 |
| `watcher.update_settings` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | unsupported | 1/1 | 0/1 | 1/1 | 0/1 | 7/10 |

Section total: 100/130

Gaps in watcher:

- Missing examples: `watcher.ack_watch` (CLI, Go), `watcher.activate_watch` (CLI, Go, Response), `watcher.deactivate_watch` (CLI, Go, Response), `watcher.delete_watch` (CLI, Go), `watcher.execute_watch` (CLI, Go), `watcher.get_settings` (CLI, Go), `watcher.get_watch` (CLI, Go), `watcher.put_watch` (CLI, Go, Response), `watcher.query_watches` (CLI, Go), `watcher.start` (CLI, Go), `watcher.stats` (CLI, Go), `watcher.stop` (CLI, Go), `watcher.update_settings` (CLI, Go, Response)
- Unsupported by the client, not counted: `watcher.ack_watch` (C#), `watcher.activate_watch` (C#), `watcher.deactivate_watch` (C#), `watcher.delete_watch` (C#), `watcher.execute_watch` (C#), `watcher.get_settings` (C#), `watcher.get_watch` (C#), `watcher.put_watch` (C#), `watcher.query_watches` (C#), `watcher.start` (C#), `watcher.stats` (C#), `watcher.stop` (C#), `watcher.update_settings` (C#)

## xpack

| Endpoint | Python | JavaScript | Ruby | PHP | curl | CLI | C# | Java | Go | Request | Response | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `xpack.info` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |
| `xpack.usage` | 1/1 | 1/1 | 1/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 0/1 | 1/1 | 1/1 | 9/11 |

Section total: 18/22

Gaps in xpack:

- Missing examples: `xpack.info` (CLI, Go), `xpack.usage` (CLI, Go)
