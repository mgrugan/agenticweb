# Dugout Nightly

MLB scores and TV, standings, team and player stats with xBA and xwOBA, pitch arsenals and leaders.

Hosted MCP server `https://dugoutnightly.com/mcp`, listed in the official MCP registry as `com.dugoutnightly/dugout-nightly`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **MLB scores by date** (`tools.dugout_nightly_get_scores.get`): All MLB games on a date (Eastern Time): status (scheduled with first pitch ET, live with inning, final with extra innings), score, TV channels and the link to each game page. Omit the date for the latest night with finished games.
- **MLB standings** (`tools.dugout_nightly_get_standings.get`): MLB standings: wins, losses, winning percentage, games behind, wild-card position, run differential, streak and last 10, by division. Optional filter by league (AL, NL).
- **Search Dugout Nightly** (`tools.dugout_nightly_search.search`): Find MLB teams and players by name and get their Dugout Nightly pages.
- **Dugout Nightly open datasets** (`tools.dugout_nightly_list_open_datasets.get`): The CC BY 4.0 datasets Dugout Nightly publishes (team metrics, batting, pitching, pitch arsenals, games, ballparks and the run expectancy, linear weights, expected stats and win expectancy models), with their JSON links.
