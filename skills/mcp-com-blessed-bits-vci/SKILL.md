# Founders Value Creation Index (VCI)

Value Creation Index (VCI) — the value a founder creates for others. Free, read-only rankings.

Hosted MCP server `https://vci.blessed-bits.com/api/mcp`, listed in the official MCP registry as `com.blessed-bits/vci`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Company leaderboard** (`search.vci_get_leaderboard.get`): Company leaderboard (companies, not people). Latest published VCI company leaderboard. VCI rank is value for others in dollars. velocity is average dollars per year since IPO. residual_pct ranks by the percent of company value outside founders. For founder/people rankings use get_founder_leaderboard.
- **Homepage spotlights** (`search.vci_get_extremes.get`): The four homepage spotlight companies for this published run: Speed · founding, Speed · IPO, Open ownership, and Still founder-weighted.
- **Founder leaderboard** (`search.vci_get_founder_leaderboard.get`): Founder (people) leaderboard: ranks individual founders by value creation credited to them across their companies, or by average credited dollars per year since founding. Use this for 'Who are the top value creators?' or founder rankings. For company rankings use get_leaderboard.
