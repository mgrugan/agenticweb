# RELTO MLS Photo Rules

Look up any MLS board's published rule for virtually staged listing photos. No key needed.

Hosted MCP server `https://relto.app/api/mcp`, listed in the official MCP registry as `app.relto/relto`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check the MLS board rule for staged photos** (`tools.relto_check_board_rule.get`): Look up the MLS board rule that governs a virtually staged listing photo, from the policy records RELTO maintains and serves through its policy API: whether disclosure is required, where it must appear, whether the original photo must accompany the staged one, the fines on record, and the sources the record rests on. Identify the board with board_id or board_name, or give a city, state or ZIP: a location that maps to more than one board returns the candidate boards and no rule, because a jurisdiction is never assumed. A board named by board_id is labeled caller supplied. Pass policy_snapshot_i
