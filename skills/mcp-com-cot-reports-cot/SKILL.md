# COT-Reports

CFTC Commitments of Traders data for every CFTC futures market: positions, history, COT index.

Hosted MCP server `https://mcp.cot-reports.com`, listed in the official MCP registry as `com.cot-reports/cot`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List COT markets** (`search.cot_list_markets.get`): Lists the CFTC markets COT-Reports covers (370+): CFTC code, ticker, name, exchange, category and which report families exist for each. Filter by a search text, a category or a report family. Available at every level.
- **Latest COT snapshot of every market** (`search.cot_get_latest_snapshot.get`): The latest Legacy COT report of every market, 100 markets per answer (use offset for the next page): net positions of large speculators and commercials, their change since the previous report, and open interest. Filter by category. Available at every level. Both CFTC variants (Futures Only and Futures & Options Combined) with COT Premium and Data API keys; without an account and with a free account, each report's default variant.
- **Markets at positioning extremes** (`search.cot_scan_extremes.get`): Markets where large speculators are crowded long or short this week (the Crowding score: a blend of the 26-, 52- and 156-week percentiles of their net position as % of open interest; crowded long from 80 until it falls below 75, crowded short from 20 until it rises above 25), from the Legacy Futures Only report. COT Premium only, as on the website.
- **COT weekly summary** (`search.cot_get_weekly_summary.get`): The weekly summary of the 35 main markets (currencies, crypto, metals, energy, agriculture, stock indices) from the latest Legacy report: net positions of speculators and commercials and their change. Available at every level. Both CFTC variants (Futures Only and Futures & Options Combined) with COT Premium and Data API keys; without an account and with a free account, each report's default variant.
- **COT release schedule** (`search.cot_get_release_schedule.get`): Which COT report is the latest, when it was published, and when the next one is due (the CFTC publishes every Wednesday and Friday at 3:30 PM Eastern, with positions as of Monday and Wednesday; a U.S. federal holiday moves it). Available at every level.
- **Explain a COT concept** (`search.cot_explain_cot.get`): A short explanation of a COT concept — the trader groups, net positions, open interest, the four report families, the COT index, release timing — with a link to the full guide. Available at every level.
