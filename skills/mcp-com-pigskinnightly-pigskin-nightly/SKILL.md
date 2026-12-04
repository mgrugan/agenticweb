# Pigskin Nightly

NFL scores, TV, standings, injuries, EPA player stats, playoff chances and a fourth-down simulator.

Hosted MCP server `https://pigskinnightly.com/mcp`, listed in the official MCP registry as `com.pigskinnightly/pigskin-nightly`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **NFL standings** (`tools.pigskin_nightly_get_standings.get`): Current NFL standings: every team's record (W-L-T), playoff seed, point differential, division and conference records, home/road, streak. Filter by conference (AFC, NFC) or division (e.g. 'AFC North'). Use for 'standings', 'who leads the NFC East', 'playoff picture', 'X's record'.
- **NFL scores and schedule** (`tools.pigskin_nightly_get_scores.get`): NFL games of a week (default: the current week) or of one date: status (scheduled with kickoff ET, live with quarter and clock, final), score, TV channels, stadium and the link to each game page (recap, box score, win probability). Pass week (1-18, or 1-5 with season_type 'postseason': Wild Card, Divisional, Conference, Pro Bowl, Super Bowl) or a date (YYYY-MM-DD, Eastern Time).
- **NFL injury report** (`tools.pigskin_nightly_get_injuries.get`): Current NFL injury report: every listed player with status (Out, Doubtful, Questionable, Injured Reserve and others) and injury. Optional team and status filters. Checked every 15 minutes.
- **NFL playoff odds** (`tools.pigskin_nightly_get_playoff_odds.get`): Pigskin Nightly's playoff odds from 10,000 simulations of the rest of the season: each team's chance to make the playoffs, win the division, earn the bye, win the conference and the Super Bowl, with projected record. Optional team or conference filter.
- **Deserved Standings (Lab)** (`tools.pigskin_nightly_get_deserved_standings.get`): Pigskin Nightly Lab: the NFL standings and playoff seeds as if every game had gone to the team that deserved it from the snaps (deserved win probability from the play-by-play). Real record vs deserved wins, luck in wins, deserved seed; who is living on borrowed wins and who is locked out. Optional conference or team. CC BY 4.0.
