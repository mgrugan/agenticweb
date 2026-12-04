# Golf Sim Data Agent API

Indoor golf simulator demand data: query venues, markets and rollups, plus public pages. No key.

Hosted MCP server `https://golfsimdata.com/api/agent`, listed in the official MCP registry as `com.golfsimdata/agent-api`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Golf Sim Data data** (`developer.agent_api_about.get`): What Golf Sim Data (https://golfsimdata.com) measures at indoor golf simulator studios, its plans, free sample day and every document id, plus its sister sites.
- **Search Golf Sim Data** (`developer.agent_api_search.search`): Ask a question in plain language. Returns the most relevant passages from Golf Sim Data's public pages, each with its canonical URL to cite, plus its free sample day. Set site to all to search every Fron Research site.
- **Query venue and market data** (`developer.agent_api_data.get`): Structured rows from the Consumer Recreation Demand API (https://api.fronresearch.com/v1): markets, venues, bookable slots and a utilization and a revenue estimate per venue, market or day. Without a key every query reads one free sample day for every venue, whatever dates are asked (the response's tier, free_day and range say what was read); a caller that connects to https://fronresearch.com/api/agent with "Authorization: Bearer <key>" reads the history its plan covers (a site's own /api/agent does not forward keys). Start with endpoint index (the sample day and endpoints), then markets or ve
