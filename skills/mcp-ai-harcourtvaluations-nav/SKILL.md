# Harcourt Valuations

Independent NAV and P/NAV for listed mining companies, built from filed technical reports. Free.

Hosted MCP server `https://mcp.harcourtvaluations.ai/mcp`, listed in the official MCP registry as `ai.harcourtvaluations/nav`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Harcourt's published NAV for a covered miner** (`tools.nav_get_published_nav.get`): Returns Harcourt Valuations' published net asset value per share, price to NAV, commodity, assets and model date for a covered mining company, or the whole coverage list when no ticker is given. A direct read of Harcourt's published figures: exact, fast and free. Each figure is valued at the metal prices of its model date, which is returned with it, not at today's prices.
