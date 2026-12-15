# 2WinPower iGaming Reference

Read-only iGaming market profiles, providers, catalog, game search and theoretical wagering.

Hosted MCP server `https://mcp.2wpower.com/mcp`, listed in the official MCP registry as `com.2wpower/igaming-reference`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_providers** (`shopping.igaming_reference_list_providers.get`): List all provider, brand and software system records.
- **get_catalog** (`shopping.igaming_reference_get_catalog.get`): Get all catalog entries and export metadata.
- **search_games** (`shopping.igaming_reference_search_games.search`): Search by title, provider or category. Empty query lists the sample.
