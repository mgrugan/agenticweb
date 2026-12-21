# Dugout Nightly

MLB scores, standings, player stats with xBA and xwOBA, pitch arsenals, game weather and travel.

Hosted MCP server `https://dugoutnightly.com/mcp`, listed in the official MCP registry as `com.dugoutnightly/dugout-nightly`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **MLB scores by date** (`travel.dugout_nightly_get_scores.get`): All MLB games on a date (Eastern Time): status (scheduled with first pitch ET, live with inning, final with extra innings), score, TV channels and the link to each game page. Omit the date for the latest night with finished games.
- **MLB standings** (`travel.dugout_nightly_get_standings.get`): MLB standings: wins, losses, winning percentage, games behind, wild-card position, run differential, streak and last 10, by division. Optional filter by league (AL, NL).
- **Search Dugout Nightly** (`travel.dugout_nightly_search.search`): Find MLB teams and players by name and get their Dugout Nightly pages.
- **Dugout Nightly open datasets** (`travel.dugout_nightly_list_open_datasets.get`): The CC BY 4.0 datasets Dugout Nightly publishes, 40+ tables with their JSON links: team metrics and records, batter and pitcher season lines, game logs and splits, pitch arsenals, plate discipline, batted balls, WAR, fielding, baserunning, umpires and ABS challenges, power ratings, playoff odds, game predictions with calibration, and the run expectancy, linear weights, expected stats and win expectancy models.
- **MLB postseason bracket and results** (`travel.dugout_nightly_get_postseason.get`): The MLB postseason of a season: every round (Wild Card Series, Division Series, Championship Series, World Series) with seeds, series results and game scores for the current era, and the series results for any season back to the 1880s. Default: 2026. Example questions: "Who won the 2026 World Series?", "¿Quién ganó la Serie Mundial 2026?", "1986 postseason".
