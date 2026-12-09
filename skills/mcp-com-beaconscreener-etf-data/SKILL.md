# Beacon ETF data

US ETFs announced but not trading yet, new launches and closures, from SEC EDGAR filings.

Hosted MCP server `https://www.beaconscreener.com/api/mcp`, listed in the official MCP registry as `com.beaconscreener/etf-data`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search upcoming ETFs** (`data.etf_data_search_upcoming_etfs.search`): Use this to find ETFs announced in SEC registration filings, most not trading yet. Filter by words in the fund name (an issuer such as "Defiance" goes here too), a theme id from list_upcoming_themes, or a trust name copied from a result. Returns 30 funds per page, each with a slug for get_upcoming_etf and its Beacon page URL. Narrow with query, theme or trust rather than paging; page stops at 20. For funds already trading, use list_new_etfs.
- **List upcoming ETF themes** (`data.etf_data_list_upcoming_themes.get`): The themes Beacon tags announced ETFs with (AI, bitcoin, covered calls…), each with its id and how many announced funds carry it. Call it before passing `theme` to search_upcoming_etfs, which needs one of these ids.
- **List new ETFs** (`data.etf_data_list_new_etfs.get`): Use this for ETFs that already started trading: in a calendar month, or in the last 30 days when no month is given. Returns name, ticker, issuer, first trading day, themes, and whether it converted from a mutual fund. For funds not trading yet, use search_upcoming_etfs.
- **List closed ETFs** (`data.etf_data_list_closed_etfs.get`): Use this for ETFs that closed or announced their closure, newest first: last trading day, liquidation date and the SEC filing that announced it. Without a month: the 50 most recent; if total is larger, pass a month to see the rest. With a month (YYYY-MM, by last trading day): every closure of that month.
