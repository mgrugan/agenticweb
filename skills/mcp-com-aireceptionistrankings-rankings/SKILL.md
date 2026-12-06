# AI Receptionist Rankings

Ranked AI receptionists: dated prices at 100 and 200 calls, terms, integrations and the scoring.

Hosted MCP server `https://www.aireceptionistrankings.com/mcp/`, listed in the official MCP registry as `com.aireceptionistrankings/rankings`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the ranked lists** (`tools.rankings_list_rankings.get`): Every ranked list on https://www.aireceptionistrankings.com: the overall best AI receptionists plus the vertical (law firms, HVAC, plumbers, contractors, real estate, small business, solo owners) and attribute (cheap, flat-rate, Spanish, Clio, Jobber, HubSpot, after-hours) lists, with how each is ordered. Source: AI Receptionist Rankings, data read from vendor pages, https://www.aireceptionistrankings.com/
- **Get a ranked list** (`tools.rankings_get_rankings.get`): A ranked list of AI receptionists with each vendor's cost at 100 and 200 calls a month (3-minute calls), plan limit, billing model, contract, trial, spam billing, verified integrations and the score with its breakdown. Defaults to the overall list. Accepts a slug from list_rankings (for example "best-ai-receptionist-for-law-firms"). Source: AI Receptionist Rankings, data read from vendor pages, https://www.aireceptionistrankings.com/
