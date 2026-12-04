# Filings Intel MCP

SEC EDGAR filings for AI agents: company lookup, filings, financials, insider trades. No keys.

Hosted MCP server `https://filings.datakoot.com/mcp`, listed in the official MCP registry as `com.datakoot/sec-edgar-filings`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Company Lookup** (`search.sec_edgar_filings_company_lookup.search`): Resolve a stock ticker or company name to its SEC identity: CIK number, official name, ticker(s), exchange(s), industry (SIC), and fiscal year end. Start here before other Filings Intel calls.
- **Recent Filings** (`search.sec_edgar_filings_recent_filings.get`): List a company's most recent SEC filings (10-K annual reports, 10-Q quarterly, 8-K material events, S-1 IPO registrations, etc.) with filing dates and direct document links. Optionally filter by form type.
- **Filing Search** (`search.sec_edgar_filings_filing_search.search`): Full-text search across all EDGAR filings for a keyword or phrase (e.g. a risk factor, product name, or executive). Returns matching filings with company, form type, and date. Optionally restrict to a form type.
- **Financials** (`search.sec_edgar_filings_financials.get`): Get reported financial facts for a company from XBRL data in its filings: revenue, net income, total assets, liabilities, equity, EPS, and cash — most recent reported values, or the full history of one specific us-gaap concept.
- **Insider Transactions** (`search.sec_edgar_filings_insider_transactions.get`): List recent insider ownership filings (Form 3/4/5) for a company — the filings officers, directors, and 10% owners submit when they buy or sell shares. Returns the filings with dates and links.
