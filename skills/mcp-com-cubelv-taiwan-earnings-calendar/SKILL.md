# Taiwan Earnings Calendar

Earnings, investor conference and shareholder meeting dates for Taiwan stocks.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-earnings-calendar`, listed in the official MCP registry as `com.cubelv/taiwan-earnings-calendar`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get the corporate calendar** (`tools.taiwan_earnings_cale_get_calendar.get`): Upcoming events of Taiwan-listed companies by date, for given stocks or the whole market: investor conferences, financial report dates and shareholder meetings. Use it for questions such as when a company reports or holds its next investor conference, and what is on this week. Data comes from the CubeLV Market Data API (https://cubelv.com/en/mcp/taiwan-earnings-calendar/): each call names a method and passes its arguments in args.
- **Get newly published results** (`tools.taiwan_earnings_cale_get_published_reports.get`): Financial reports Taiwan-listed companies have just published, with year-to-date revenue, profit and EPS from the announcement, and the dates a company published its reports over the past year. Data comes from the CubeLV Market Data API (https://cubelv.com/en/mcp/taiwan-earnings-calendar/): each call names a method and passes its arguments in args.
