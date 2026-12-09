# AgentNative data exchange by Dennery

Data exchange for agents: SEC filings, courts, recalls, sanctions, CPI, live parking. Query fee.

Hosted MCP server `https://agentnative.dennery.ai/mcp`, listed in the official MCP registry as `com.cazimedia.agentnative/data-exchange`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ask in plain language** (`data.data_exchange_ask.get`): Free. Not sure which tool? Ask in plain words; get ranked routes with the exact call. A free, clearly best route is answered inline. No AI model.
- **Describe focused endpoints** (`data.data_exchange_describe.get`): Free. No arguments: the focused endpoints and their tools. With endpoint: its tools (connectors page by cursor). With endpoint and tool: the full schema for call.
- **list_official_sources** (`data.data_exchange_list_official_sources.get`): Free. The official source scopes covered, with discovery state and coverage. No rows.
- **Find datasets and live feeds** (`data.data_exchange_search_discovered_datasets.search`): Start here. Free. Searches hosted datasets, live feeds, then the wider catalog; each hit has queryable, price, columns, coverage and a ready mcp_call.
- **get_coverage_status** (`data.data_exchange_get_coverage_status.get`): Free. Discovery, materialization, queryable-row, queue and freshness counts.
- **list_imported_datasets** (`data.data_exchange_list_imported_datasets.get`): Free, paged list of queryable datasets. q searches, cursor pages.
