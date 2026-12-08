# Hoops Nightly

Live NBA data: scores, TV channels, standings, injuries, player stats and open datasets.

Hosted MCP server `https://hoopsnightly.com/mcp`, listed in the official MCP registry as `com.hoopsnightly/hoops-nightly`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **NBA standings** (`data.hoops_nightly_get_standings.get`): Current NBA standings for the season: rank, wins-losses, win %, games back, streak, last 10, home and road records. Optional conference filter (East or West). Use for 'standings', 'who leads the West', 'playoff picture', 'X's record'.
- **NBA scores by date** (`data.hoops_nightly_get_scores.get`): All NBA games on a date (Eastern Time) with status (scheduled with tip-off ET/PT, live with clock, final), score, TV channels, top scorers and the link to each game page (recap and box score). Default: today in ET.
- **NBA injury report** (`data.hoops_nightly_get_injuries.get`): Current NBA injury report: every listed player with status (Out, Doubtful, Questionable, Day-To-Day), injury and estimated return. Optional team filter and status filter. Checked every 15 minutes.
- **NBA schedule difficulty** (`data.hoops_nightly_get_schedule_difficulty.get`): How hard an NBA team's schedule is: every game scored 0-100 (percentile among all games of the season) from back-to-backs, rest, road trips, travel miles, time zones and opponent strength; the team's rank for the rest of the season and for the next 14 days, and its toughest week. Omit the team for all 30 teams ranked.
