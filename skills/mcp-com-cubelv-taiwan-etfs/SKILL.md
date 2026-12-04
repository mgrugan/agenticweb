# Taiwan ETFs

Taiwan ETF data in English: full holdings, holding changes, distributions, fund size, mutual funds.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-etfs`, listed in the official MCP registry as `com.cubelv/taiwan-etfs`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get ETF distributions, size and NAV** (`data.taiwan_etfs_get_distributions_and_size.get`): Distribution history of a Taiwan ETF, and its size, units outstanding, holders and NAV over time. Data comes from the CubeLV Market Data API (https://cubelv.com/en/mcp/taiwan-etfs/): each call names a method and passes its arguments in args. Codes are TWSE- and TPEx-listed ETF codes. Methods: - etfDistributions (Taiwan ETF distributions): Ex-dividend dates, record dates, payment dates and distribution per unit of TWSE- and TPEx-listed ETFs, newest ex-dividend date first, including announced distributions not yet ex-dividend. Args: market: Market of the ETF; omit for all (TWSE, TPEX); symbol: E
