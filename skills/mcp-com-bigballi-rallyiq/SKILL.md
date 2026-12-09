# RallyIQ

Tennis game plans, scouting reports and match breakdowns from shot-by-shot charted matches.

Hosted MCP server `https://bigballi.com/RallyIQ/mcp`, listed in the official MCP registry as `com.bigballi/rallyiq`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Tennis tactical leaderboards** (`tools.rallyiq_get_leaders.get`): Top 10 ATP or WTA players on one tactical measure: direction_choice: Picks the more valuable direction for the stroke being hit (per 100 shots, opponent-adjusted). execution: Gets more out of a shot than the same choice usually yields (per 100 shots, opponent-adjusted). shot_selection: Chooses strokes worth more than the position average; partly reflects the ball they were given (per 100 shots, opponent-adjusted). fewest_points_left: Smallest gap per 100 shots between the direction chosen and the best-value direction for that stroke. most_exploitable_serve: Points per 100 first serves an optim
