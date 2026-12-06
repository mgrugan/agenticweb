# Tresca

Read-only search of MCP servers and agent skills for engineering software, with sourced facts.

Hosted MCP server `https://tresca.app/mcp`, listed in the official MCP registry as `app.tresca/catalog`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List disciplines and tools** (`search.catalog_list_disciplines.get`): Tresca's engineering disciplines, the tools in each that have MCP servers or skills (with counts), and the slugs to pass as discipline to search_listings.
