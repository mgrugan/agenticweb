# Bowling Data Agent API

Bowling center demand data: query venues, markets and rollups, plus public pages. No key.

Hosted MCP server `https://bowlingdata.co/api/agent`, listed in the official MCP registry as `co.bowlingdata/agent-api`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Bowling Data data** (`developer.agent_api_about.get`): What Bowling Data (https://bowlingdata.co) measures at bowling centers, its plans, free sample day and every document id, plus its sister sites.
- **Search Bowling Data** (`developer.agent_api_search.search`): Search Bowling Data's public pages with a plain-language question. Returns the most relevant passages, each with its canonical URL, plus its free sample day. Set site to all to search every Fron Research site.
- **Query venue and market data** (`developer.agent_api_data.get`): Structured rows from the Consumer Recreation Demand API (https://api.fronresearch.com/v1, reference https://fronresearch.com/data/history/): markets, venues, bookable slots, and utilization and GBV per venue, market or day. Field revenue is GBV: the value of inferred bookings at the venue's posted public prices. It is in major units of its stated currency, converted from the API's minor units, and null when not measured. Without a key every query reads one free sample day for every venue, whatever dates are asked (the response's tier, free_day and range say what was read); a key sent to https:
