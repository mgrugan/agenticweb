# 補助雷達 Taiwan Grants

Free, read-only search of open Taiwan government grants and subsidies, with an eligibility screen.

Hosted MCP server `https://twgrants.ayskilllab.com/mcp`, listed in the official MCP registry as `com.ayskilllab/twgrants`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Upcoming deadlines** (`search.twgrants_upcoming_deadlines.get`): Open grants closing in the next days (14 unless you say, 30 at most), soonest first. Up to 10 rows an answer and 3 pages; 300 rows a day per address.
- **Eligibility screen (Taiwan)** (`search.twgrants_screen_grants.get`): Taiwan grants open now, opening soon or with no fixed deadline, screened by the rules of the free check at https://twgrants.ayskilllab.com/check: who can apply, then the county, then the limits a notice states in so many words (years since founding, capital, employees, the SME standard). Each row says why it is listed, with the notice's sentence, and is one of fits, unconfirmed (the notice doesn't say who or where) or may_not_fit (a stated limit disagrees; it can belong to one sub-item, so read the notice). Leave out what you don't know; it is then not compared. Reasons are in Chinese, as the 
- **Expected next rounds** (`search.twgrants_next_round_forecasts.get`): Programmes whose next round is already listed, or can be placed in a month because at least two past rounds opened in it. An estimate says so (basis: estimate) and is not an announcement. Up to 10 rows an answer and 3 pages; 300 rows a day per address.
