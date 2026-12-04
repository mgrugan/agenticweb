# AgentNative data exchange: free samples and insights

Free samples, summaries and provenance for each dataset, plus live feeds. Query fee for filters.

Hosted MCP server `https://agentnative.dennery.ai/mcp/free-official-data-insights`, listed in the official MCP registry as `com.cazimedia.agentnative/official-provenance-aggregations-insights-free-samples-open-data`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search federal datasets** (`data.official_provenance_search_datasets.search`): Free. Searches Data.gov metadata for US federal datasets; matches with provenance, no rows.
- **list_official_sources** (`data.official_provenance_list_official_sources.get`): Free. The official source scopes covered, with discovery state and coverage. No rows.
- **Find datasets and live feeds** (`data.official_provenance_search_discovered_datasets.search`): Start here. Free. Searches hosted datasets, live feeds, then the wider catalog. Each hit gives queryable, rows, latest_record_date, columns, price (null if no wallet), coverage, route (verified, unverified, failed), publisher_type, licence and a ready mcp_call.
- **get_coverage_status** (`data.official_provenance_get_coverage_status.get`): Free. Discovery, materialization, queryable-row, queue and freshness counts.
- **list_imported_datasets** (`data.official_provenance_list_imported_datasets.get`): Free, paged list of queryable datasets with row_count, latest_record_date, checked_at, columns, coverage and default_order. Use q to search, cursor to page.
- **sample_us_federal_register** (`data.official_provenance_sample_us_federal_register.get`): Use this free no-auth tool: three Federal Register records plus aggregates over the latest 25 documents, with record URLs and provenance.
