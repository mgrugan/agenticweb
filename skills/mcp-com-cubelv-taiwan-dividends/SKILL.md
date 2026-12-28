# Taiwan Dividends

Taiwan ex-dividend and payment dates: dividend per share, last day to buy, and reminders.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-dividends`, listed in the official MCP registry as `com.cubelv/taiwan-dividends`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get the ex-dividend calendar** (`tools.taiwan_dividends_get_ex_dividend_calendar.get`): Which day Taiwan stocks and ETFs go ex-dividend, the dividend per share, the last day to buy, the payment date and the yield, for given codes or the whole market. Use it for questions such as when 0056 goes ex-dividend, when a stock pays its dividend, how much it pays this time, and what goes ex-dividend or is paid this week. Data comes from the CubeLV Market Data API (https://cubelv.com/en/mcp/taiwan-dividends/): each call names a method and passes its arguments in args.
