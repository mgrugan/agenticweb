# Pitch Time — Fair Youth Soccer Lineups

Fair youth soccer lineups, rotations, formations, playing time, age groups and fixtures.

Hosted MCP server `https://pitchtime.app/mcp`, listed in the official MCP registry as `app.pitchtime/lineups`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Recommend a youth soccer formation** (`tools.lineups_recommend_formation.get`): Choose a formation for 7v7 (U8–U10), 9v9 (U11–U12) or 11v11 (U13+), with alternatives and coaching notes. Explicit format takes precedence over age; defaults to balanced 7v7.
- **Calculate equal playing time** (`tools.lineups_calculate_playing_time.get`): Calculate minutes and percentage per player, bench size, a simple segment length and whether equal shares meet a 50% minimum. This is an equal-share calculation, before any goalkeeper constraints.
