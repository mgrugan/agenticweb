# Northscore

Canadian sports schedules, live scores, results and standings, from Northscore.

Hosted MCP server `https://mcp.northscore.ca/mcp`, listed in the official MCP registry as `ca.northscore/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Leagues and Teams** (`tools.mcp_search_leagues.search`): Use this to turn the name of a Canadian team, league or organization into the canonical ids (e.g. "usports_wbb_carleton") that get_games, get_standings and find_next_game require. Each result has its id, kind, sport, northscore.ca page link and whether it has games and standings. A conference inside a league (e.g. OUA) is not a result: pass it as the get_standings group. NPL and the CCAA national championships are not in search: use the league id "npl" directly. An empty result usually means Northscore does not cover that team or league.
- **Get Games** (`tools.mcp_get_games.get`): Use this for schedules, live scores and results, e.g. "what games are on tonight", "did Carleton win", "the Surge schedule". Returns one list sorted by start time: each game has its teams, status and start time, the score once it is live or final, and venue and broadcasts where known. Filter by sport, league_ids, organization_ids and team_ids (ids from search_leagues), status and date range; different filters combine with AND, values within one filter with OR. With no dates it returns today and the next 14 days. For recent results pass a past start_date and order "desc": the range then ends to
