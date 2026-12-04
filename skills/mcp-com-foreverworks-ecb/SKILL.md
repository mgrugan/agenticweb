# ECB exchange rates

Look up the European Central Bank's euro rate for any day, and convert between any two currencies.

Hosted MCP server `https://mcp.foreverworks.com/ecb`, listed in the official MCP registry as `com.foreverworks/ecb`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Health** (`finance.ecb_health.get`): Whether the ECB's reference rates can be read now: the date of its latest fixing and how many currencies it carries against the euro.
- **ECB rates: every currency on a day, or a window** (`finance.ecb_rates.get`): The ECB's reference rates as fixings, oldest first, each currency in units per 1 EUR as the ECB published it. With date (default today): every currency's rate in force that day, all from one fixing, whose date the answer gives. With from (and to, default today): every fixing the ECB published in the window, as many as fit in 2000 rates a call (a year of seven currencies, or all of them for about three months). Name currencies to narrow either; leave them out for all. Use it for a chart, an average or a check across several days.
