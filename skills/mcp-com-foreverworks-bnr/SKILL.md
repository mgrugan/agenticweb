# BNR exchange rates

Look up the National Bank of Romania's rate for any day, and convert amounts to and from RON.

Hosted MCP server `https://mcp.foreverworks.com/bnr`, listed in the official MCP registry as `com.foreverworks/bnr`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Health** (`finance.bnr_health.get`): Whether BNR's rates can be read now: the date of its latest fixing and how many currencies it carries.
- **BNR rates: several currencies, or a window** (`finance.bnr_rates.get`): BNR's reference rates as series, the exact text BNR published. With date (default today): each currency's rate in force that day, from the day's fixing or the last banking day's before it. With from (and to, default today): every fixing BNR published in the window, oldest first, at most 366 days and 2000 rates a call. Without currencies, every currency BNR published. Each series carries its multiplier (RON per 1, or per 100 for HUF, JPY, KRW and a few others).
