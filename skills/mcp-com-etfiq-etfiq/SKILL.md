# ETFIQ

Independent US ETF data for research agents: 33 tools, holdings to risk checks, each dated.

Hosted MCP server `https://mcp.etfiq.com`, listed in the official MCP registry as `com.etfiq/etfiq`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find an ETF** (`data.etfiq_etf_search.search`): Find US listed ETFs by ticker, fund name or a word from the name; etf_profile then takes the ticker. A former ticker answers with the fund it trades as now, a closed fund with its page and closing day. Funds filed but not trading come back in filed, never as results. Refuses rather than returning a near match.
- **All themes** (`data.etfiq_etf_themes.get`): Every theme ETFIQ publishes and how many funds each holds. Call when unsure what a theme is called, then etf_theme.
- **What ETFIQ publishes** (`data.etfiq_etfiq_sections.get`): What ETFIQ publishes, section by section with page counts, and start_here: the main pages (flows, weekly report, model portfolios, issuers, methodology, rankings, screener). Start here when the question is not about one fund.
- **Screen ETFs by filters** (`data.etfiq_etf_screen.get`): Every fund matching filters, with net assets and the source and date of that number. Filters: desk, issuer, max_fee_pct, min_assets_usd, tracks (index), min_yield_pct (12-month), pays (payout frequency), sort. count is the whole set: when fewer rows return, truncated and note say so; first names every fund tied at the top. Fees are percentages. Funds with no data for a filter are set aside and counted, not failed. For "find all X" and "cheapest X".
- **Published rankings** (`data.etfiq_etf_rankings.get`): The ranked lists ETFIQ publishes, or one of them. Each ranks one published number inside a stated set, such as the cheapest funds in a theme or buffer funds closest to their cap. No argument lists them.
- **ETF fund flows** (`data.etfiq_etf_flows.get`): Fund flows as ETFIQ computes them: daily change in shares outstanding times NAV. With ticker: that fund's net flow over 1D, 1W, 1M, 3M, YTD and 1Y with dates, share of starting net assets and streak. Without: the biggest inflows and outflows among funds with daily data for window (default 1W), funds counted, each row's last day (through), and the latest weekly report. Filter by desk, category or issuer.
