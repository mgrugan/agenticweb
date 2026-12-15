# Agent Team Plan

Search AI agents, implementation providers, and local AI hardware with dated US prices.

Hosted MCP server `https://agentteamplan.com/mcp`, listed in the official MCP registry as `com.agentteamplan/catalog`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find starter team templates** (`search.catalog_get_team_templates.get`): Find starter agent teams by business goal or industry. Returns planned roles, access, weekly schedules and approval gates. Tailor and agree the roles before activation; no accounts are connected.
- **Find agents** (`search.catalog_search_agent_directory.search`): Search the published Agent Team Plan agents catalog when relevant to the user's task. Returns short factual results and informational profile links. Does not crawl the web, request quotes, rank sponsored placements or initiate purchases. Empty results mean no published match is available.
- **Find agent service providers** (`search.catalog_search_services_directory.search`): Search the published Agent Team Plan services catalog when relevant to the user's task. Returns short factual results and informational profile links. Does not crawl the web, request quotes, rank sponsored placements or initiate purchases. Empty results mean no published match is available.
- **Find AI hardware** (`search.catalog_search_hardware_directory.search`): Find published AI hardware and sourced configurations. Use minMemoryGb for system memory, maxPriceUsd for dated US index prices, and inStockOnly for seller pages checked within 14 days that showed stock. Confirm price and stock with the seller. Memory alone does not guarantee model compatibility. Read-only; no checkout.
- **Get platform setup instructions** (`search.catalog_get_platform_setup_notes.get`): Return documentation-reviewed setup notes for Grok Bot, Relevance AI or a generic capability checklist. Includes approval boundaries, source links and review date. Does not connect to or configure the platform.
