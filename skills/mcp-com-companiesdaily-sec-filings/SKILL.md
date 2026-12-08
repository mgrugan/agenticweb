# Companies Daily – SEC filings of US companies

SEC EDGAR data on US companies, daily: 8-K events, bankruptcies, late filings, Form D, XBRL.

Hosted MCP server `https://companiesdaily.com/mcp`, listed in the official MCP registry as `com.companiesdaily/sec-filings`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search US companies** (`data.sec_filings_search_companies.search`): Finds US companies in the Companies Daily database by name, ticker or SEC CIK: name, CIK, tickers, exchanges, kind of filer, status, city and state, url of the company page. The database holds every listed company and every company with a classified SEC filing since Oct 1, 2026. Details and filing history: get_company.
- **SEC filing events with filters** (`data.sec_filings_list_events.get`): Classified SEC filings of US companies (bankruptcies, debt defaults, delisting notices, late filings, restatements, leadership changes, IPOs, Form D raises, annual and quarterly reports…) filtered by type, day or date range and state; newest first, with paging. Each item: dates, type, form, 8-K items, detail, amount, link to the filing on EDGAR, company and url of its page.
- **Daily edition of SEC filings** (`data.sec_filings_get_daily_edition.get`): What US companies filed with the SEC on one EDGAR business day: companies by event type and full lists of bankruptcies, revocations, debt defaults, delisting notices, late filings and restatements. Without a date: the latest ready edition.
- **Daily editions** (`data.sec_filings_list_editions.get`): EDGAR business days with an edition, newest first: state (ready or open), companies with classified filings, bankruptcies, late filings, delisting notices, leadership changes, IPOs, private raises.
