# Chessonomy

Read-only chess position inspection, PGN summaries, opening guides, puzzles and Elo estimates.

Hosted MCP server `https://www.chessonomy.com/api/mcp`, listed in the official MCP registry as `com.chessonomy/chessonomy`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_opening_guide** (`tools.chessonomy_get_opening_guide.get`): Read a published opening lesson by slug; omit slug to list available lessons.
- **get_daily_puzzle** (`tools.chessonomy_get_daily_puzzle.get`): Get today's public daily training puzzle in UTC. Solution omitted unless explicitly requested.
- **calculate_elo** (`tools.chessonomy_calculate_elo.get`): Estimate rating changes for wins, draws and losses using the traditional Elo formula, not platform-specific Glicko.
- **get_training_resources** (`tools.chessonomy_get_training_resources.get`): Return links to Chessonomy public study resources by topic.
