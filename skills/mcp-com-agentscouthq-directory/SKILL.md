# AgentScout

Free, read-only search over 6,000+ AI agent tools and 3,200+ MCP servers. No sign-up.

Hosted MCP server `https://mcp.agentscouthq.com/mcp`, listed in the official MCP registry as `com.agentscouthq/directory`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI agent tools** (`search.directory_search_tools.search`): Search the AgentScout directory of AI agent tools and MCP servers by keyword, with optional category, pricing, open-source and data-locality (runs_locally) filters. Each result has data_locality (offline, self_hosted, cloud or unknown) with a plain note. Returns up to 25 matches with pricing as the maker states it and the AgentScout listing URL.
- **List categories** (`search.directory_list_categories.get`): List every AgentScout category with its tool count and page URL.
- **List AgentScout maker packages & pre-trained bots** (`search.directory_list_packages.get`): List AgentScout's 4 maker listing packages ($0, $15 Fast-Track with a same-day Google sitemap submission, a Bing and IndexNow ping, and a launch post on @AgentScoutHQ and @clampdown19, $49 category pin, $99/wk sponsor) and the Made by AgentScout pre-trained bot lineup. The $99 weekly sponsorship includes submissions to about 25 other AI directories. That work is not a separate listing tier.
