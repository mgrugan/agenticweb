# Fron Research Agent API

Venue demand data (saunas, bowling, trampoline, golf sims, pickleball): query rows, no key needed.

Hosted MCP server `https://fronresearch.com/api/agent`, listed in the official MCP registry as `com.fronresearch/agent-api`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Fron Research data** (`developer.agent_api_about.get`): What Fron Research and its Check sites measure (saunas, bowling, trampoline parks, golf simulators, pickleball), their URLs, plans, free sample days and every document id.
- **Search Fron Research** (`developer.agent_api_search.search`): Search the public pages of Fron Research and its sites with a plain-language question. Returns the most relevant passages, each with its canonical URL, plus the matching free sample days.
- **Query venue and market data** (`developer.agent_api_data.get`): Structured rows from the Consumer Recreation Demand API (https://api.fronresearch.com/v1, reference https://fronresearch.com/data/history/): markets, venues, bookable slots and a utilization and a revenue estimate per venue, market or day (revenue in dollars, already converted from the API's cents). Without a key every query reads one free sample day for every venue, whatever dates are asked (the response's tier, free_day and range say what was read); a key sent to https://fronresearch.com/api/agent as "Authorization: Bearer <key>" reads the history its plan covers. Start with endpoint index (
