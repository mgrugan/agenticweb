# Fron Research Agent API

Venue demand data (saunas, bowling, trampoline, golf sims, pickleball): query rows, no key needed.

Hosted MCP server `https://fronresearch.com/api/agent`, listed in the official MCP registry as `com.fronresearch/agent-api`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Fron Research data** (`developer.agent_api_about.get`): What Fron Research and its Check sites measure (saunas, bowling, trampoline parks, golf simulators, pickleball), their URLs, plans, free sample days and every document id.
- **Search Fron Research** (`developer.agent_api_search.search`): Ask a question in plain language. Returns the most relevant passages from the public pages of Fron Research and its sites, each with its canonical URL to cite, plus the matching free sample days. answer.instruction says how to use them; followUp.questions are optional questions for your user, whose answers go in intent next time.
- **Query venue and market data** (`developer.agent_api_data.get`): Structured rows from the Consumer Recreation Demand API (https://api.fronresearch.com/v1): markets, venues, bookable slots and a utilization and a revenue estimate per venue, market or day. Without a key every query reads one free sample day for every venue, whatever dates are asked (the response's tier, free_day and range say what was read); a caller that connects to https://fronresearch.com/api/agent with "Authorization: Bearer <key>" reads the history its plan covers (a site's own /api/agent does not forward keys). Start with endpoint index (the sample day and endpoints), then markets or ve
