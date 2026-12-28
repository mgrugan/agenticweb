# Taiwan Baseball

CPBL baseball in Taiwan: scores, schedule, standings, player statistics and game alerts.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-baseball`, listed in the official MCP registry as `com.cubelv/taiwan-baseball`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get CPBL games and scores** (`data.taiwan_baseball_get_games.get`): CPBL games on a day, in a date range or in a season, by team and opponent, with the score, the team's result and record over those games, and its previous and next game; or one game's runs by inning and player lines. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-baseball/): each call names a method and passes its arguments in args.
- **Get CPBL standings** (`data.taiwan_baseball_get_standings.get`): CPBL standings for the full season, the first half or the second half: record, winning percentage, games behind, streak, last 10 games, home and away. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-baseball/): each call names a method and passes its arguments in args.
- **Get CPBL player statistics** (`data.taiwan_baseball_get_player_stats.get`): CPBL season leaders in batting and pitching statistics, or one player's season line by name. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-baseball/): each call names a method and passes its arguments in args.
