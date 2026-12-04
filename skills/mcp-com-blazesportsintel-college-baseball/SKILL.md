# com.blazesportsintel/college-baseball

Live NCAA DI college baseball scores, standings, schedules, rankings, and sabermetrics.

Hosted MCP server `https://sabermetrics.blazesportsintel.com/mcp`, listed in the official MCP registry as `com.blazesportsintel/college-baseball`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **bsi_get_scoreboard** (`tools.college_baseball_bsi_get_scoreboard.get`): Get college baseball scores and game results returned by the configured providers. Includes team names, scores, venue, game status, source, and fetch time.
- **bsi_get_standings** (`tools.college_baseball_bsi_get_standings.get`): Get current college baseball conference standings including wins, losses, win percentage, runs scored, runs allowed, run differential, streak, and games back.
- **bsi_get_rankings** (`tools.college_baseball_bsi_get_rankings.get`): Get the national college baseball Top 25 returned by the rankings source. Includes rank, team, record, movement, source, and fetch time.
- **bsi_search_intel** (`tools.college_baseball_bsi_search_intel.search`): Search the open web for college-baseball news, scouting reports, beat-writer coverage, and analytical commentary. Use this when a question needs narrative context. Defaults to trusted college-baseball domains and returns the provider in response metadata.
