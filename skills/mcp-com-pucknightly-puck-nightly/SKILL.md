# Puck Nightly

NHL scores with expected goals, standings, injuries, starting goalies with GSAx, and Team DNA.

Hosted MCP server `https://pucknightly.com/mcp`, listed in the official MCP registry as `com.pucknightly/puck-nightly`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **NHL standings** (`tools.puck_nightly_get_standings.get`): Current NHL standings: points, games played, W-L-OTL, points %, goals for and against, last 10, streak, conference, division and wild-card position, plus Puck Nightly expected-goals share. Optional filter by conference (Eastern, Western) or division (Atlantic, Metropolitan, Central, Pacific).
- **NHL scores by date** (`tools.puck_nightly_get_scores.get`): All NHL games on a date (Eastern Time): status (scheduled with puck drop ET, live with period and clock, final with OT/SO), score, shots on goal, expected goals (xG) for both teams, TV channels (US and Canada) and the link to each game page. Default: today in ET.
- **NHL starting goalies and goalie duels** (`tools.puck_nightly_get_goalie_duels.get`): The goalie matchup of every NHL game on a date (default: tonight's slate, or the most recent one): the likely starter for each team (Puck Nightly estimate from the last 10 starts and back-to-backs; the real starters once the game begins), season goals saved above expected (GSAx), save %, form over the last 5 starts and which side has the edge in net. Optional team filter.
- **NHL Team DNA (how a team plays)** (`tools.puck_nightly_get_team_dna.get`): Puck Nightly's Team DNA: how a team plays in eight traits measured from this season's play-by-play (pace, territory/Corsi share, shot quality, lockdown defense, power play, penalty kill, physical play, faceoffs), each with the raw value and its rank of 32, a one-line identity and the team that plays most alike. Without a team: the league's top and bottom team in each trait.
- **NHL injury report** (`tools.puck_nightly_get_injuries.get`): Current NHL injury report: every listed player with status (Out, Day-To-Day, Injured Reserve, Suspension), injury, expected return and latest note. Optional team filter and status filter. Checked every 30 minutes.
