# Beacon ETF data

Fundamental data on US-listed ETFs from SEC filings: cost, returns, risk, holdings, launches.

Hosted MCP server `https://www.beaconscreener.com/api/mcp`, listed in the official MCP registry as `com.beaconscreener/etf-data`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find ETFs** (`data.etf_data_find_etfs.search`): Use this to find ETFs. status "listed" (default): funds trading or once traded, filtered by name words, asset class, region, sector or theme, sorted by net assets, return, Sharpe, yield, cost or risk; 20 per page. "announced": funds filed with the SEC but not trading yet, by name words, theme id or trust; each has a slug for get_etf. "new": funds that started trading in a month (default the last 30 days). "closed": closures, newest first, or a month's. Each result has its Beacon url.
