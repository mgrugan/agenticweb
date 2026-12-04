# MarketFrame

Daily news tone for every FTSE 100 company, with stories and reasons. Free, read-only. Not advice.

Hosted MCP server `https://marketframe.app/mcp`, listed in the official MCP registry as `app.marketframe/marketframe`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **FTSE 350 news tone today** (`media.marketframe_get_ftse350_today.get`): How the news treated the FTSE 350 on the latest day (or a given day): overall mood, the biggest stories and every company's tone score (−10 clearly bad news for the company … +10 clearly good).
- **Search scored FTSE 350 news** (`media.marketframe_search_news.search`): Search every FTSE 350 story or headline MarketFrame has scored.
- **What changed overnight** (`media.marketframe_get_movers.get`): FTSE 350 companies whose news coverage turned up or down against their OWN last 30 days (change and z-score), and companies drawing unusual attention (reports or outlets at 3x their usual rate). A report is a story counted once, however many outlets repeat it. Each item has its evidence (thin, moderate, strong), today's why, and a 30-day history.
- **The weekly FTSE 350 news note** (`media.marketframe_get_weekly_note.get`): The Monday weekly note on FTSE 350 news tone: which companies had the best and worst coverage and why.
