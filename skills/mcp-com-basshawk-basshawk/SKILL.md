# BassHawk

Bass fishing on hundreds of US lakes: conditions, bite score, guide report and seasonal patterns.

Hosted MCP server `https://mcp.basshawk.com/mcp`, listed in the official MCP registry as `com.basshawk/basshawk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find BassHawk lakes** (`tools.basshawk_find_lakes.search`): Search BassHawk's lakes by name, state, or nearest to a point. Returns up to 20 lakes with their page links.
- **Best bite today** (`tools.basshawk_best_bite_today.get`): The lakes with the highest BassHawk bite score today, optionally in one state. Up to 20.
- **Seasonal bass pattern** (`tools.basshawk_get_seasonal_pattern.get`): Where largemouth are and what they eat in a given month: phase (pre-spawn, spawn, summer…), depth, structure, forage and baits. Give a lake for its region, or a state. Month defaults to this month.
