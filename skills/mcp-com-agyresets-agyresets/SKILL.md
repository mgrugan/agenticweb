# AGY Resets

The latest Gemini quota reset in Google Antigravity, the reset history and statistics.

Hosted MCP server `https://agyresets.com/mcp`, listed in the official MCP registry as `com.agyresets/agyresets`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Current reset status** (`data.agyresets_get_status.get`): Return the latest Gemini quota reset in Google Antigravity, a promised reset that has not happened yet, the active reset watch (a rule-based heuristic with no probability model) with the track record of earlier watches, aggregate statistics, and when the tracked accounts were last checked.
- **Reset history** (`data.agyresets_list_resets.get`): List published Gemini quota resets in Google Antigravity, newest first, with cursor pagination. Pass next_cursor unchanged to fetch the next page.
