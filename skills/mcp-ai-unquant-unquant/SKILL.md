# Unquant

Financial data MCP for market, company, news, macro, and US Congress research.

Hosted MCP server `https://unquant.ai/mcp`, listed in the official MCP registry as `ai.unquant/unquant`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check service status** (`media.unquant_ping.get`): Return the Unquant MCP server status for an availability check.
- **List datasets** (`media.unquant_datasets_list.get`): List available datasets with access, freshness, and coverage details for dataset selection.
- **Search datasets** (`media.unquant_datasets_search.search`): Search dataset identifiers, names, and descriptions with a plain-language financial-data query.
- **Browse the catalog** (`media.unquant_catalog_list.get`): List data, signals, tools, and workflows. Filter the catalog by the agent job, theme, item type, status, or geography.
- **Search ticker symbols** (`media.unquant_market_symbol_search.search`): Find ticker symbols by company name or ticker text for security identification.
- **Get earnings events** (`media.unquant_market_earnings.get`): Return reported or scheduled earnings events in a date range, with an optional ticker filter.
