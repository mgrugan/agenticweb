# Paperboi — Daily Chart Game

Paperboi's daily chart game in chat: call long or short on a real chart, graded by Process Score.

Hosted MCP server `https://paperboi-mcp.alphapulsx.workers.dev/mcp`, listed in the official MCP registry as `com.alphapulsx/paperboi-mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Today's Daily Chart Setup** (`tools.paperboi_mcp_get_daily_chart.get`): Today's Paperboi daily chart setup — the same real historical chart every Paperboi player worldwide gets today (the pick is derived from the NYSE calendar date, exactly as in the game). Returns the ticker, the chart pattern being taught, the setup bias, the decision price and the lesson behind the pattern. Optionally pass a date (YYYY-MM-DD) for that day's setup. No outcome or future bars are revealed — call make_call to play it.
- **How Paperboi Works** (`tools.paperboi_mcp_get_streak_info.get`): How the Paperboi daily game and the Paperboi Academy work: the daily loop, streaks, grades, and what the Academy teaches.
