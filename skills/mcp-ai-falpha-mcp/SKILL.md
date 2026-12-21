# fAlpha

Explainable model signals, drivers, news sentiment, SEC filings and macro data for US stocks.

Hosted MCP server `https://agent.falpha.ai/mcp`, listed in the official MCP registry as `ai.falpha/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Coverage check** (`media.mcp_falpha_screener_desk_coverag.get`): [Screener Desk] Whether a ticker is in fAlpha's covered universe (a signal on the latest complete model run, the same list as the REST API's /tickers/available), with its sector and latest signal date, or a page through the universe with its count and run date. The other desks return no data for tickers outside it. Available without an account.
- **Open fAlpha on the web** (`media.mcp_falpha_open_in_web.get`): [Your Record] Links to the fAlpha website and the user's account page, where plan, usage and billing are shown. For questions about the user's fAlpha plan, usage, billing or account. Not metered. Available without an account.
