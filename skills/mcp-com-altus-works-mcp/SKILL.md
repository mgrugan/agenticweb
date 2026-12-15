# Altus Works

Dated US equity options: IV, term, skew, skew beta, realised returns, beta, similar past episodes.

Hosted MCP server `https://mcp.altus-works.com/mcp`, listed in the official MCP registry as `com.altus-works/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Altus record** (`tools.mcp_search.search`): Search the Altus record: published articles and episode write-ups, the daily sheet for any date since 2014, and the definition of every reading. Returns ids, titles and links; read one in full with fetch.
- **Daily sheet: what happened in US equity options on a trade date** (`tools.mcp_altus_daily_sheet.get`): What happened in US equity options on one trade date, as one index-level sheet built from the 50 largest S&P 500 names and SPY: SPY's move in percent and standard deviations; SPY's 30-day implied vol, put/call skew and term structure; the vol regime; the index-weighted implied vol rank, with basket implied vol against realised beneath it; the names' average pairwise correlation; how many names ranked 80 or higher, naming any seat without a rank and why; the names behind each day's change in the implied vol rank, the average pairwise correlation, basket implied vol and implied correlation, with
- **Where things stand** (`tools.mcp_altus_market_snapshot.get`): Where things stand on a date, for US equities and seven cross-asset markets: regime and how long it has held, implied-vol percentile, co-movement, skew betas and their percentiles, and what changed lately.
- **Large index moves and skew's response** (`tools.mcp_altus_large_moves.get`): Large SPY moves and how single-stock skew responded: on a date, over a window, above a size, or the largest; with the prior model's expected response, and, with by_name=true, the names that drove it on a day. With horizons, the return over each horizon after each date, for the symbol and SPY, with the held sessions and how many windows overlap.
- **Stress episodes and regime spells** (`tools.mcp_altus_episodes.get`): Stress episodes since 2014 (onset, length, conditions on the onset day) and how long each regime label held, for US equities or the seven cross-asset markets. With horizons, the return over each horizon after each date, for the symbol and SPY, with the held sessions and how many windows overlap.
