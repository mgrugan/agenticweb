# SEC Company Tickers

The US Securities and Exchange Commission's official list of every listed company: ticker symbol, company name, the exchange it trades on, and the CIK number used to look up its filings.

- **Category:** finance
- **Website:** https://www.sec.gov/search-filings/edgar-application-programming-interfaces
- **API:** https://www.sec.gov
- **robots.txt:** 71 rules apply
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Every listed company with ticker, name, exchange and CIK number

`finance.sec_company_tickers_companies.get` · `GET /files/company_tickers_exchange.json` · passed 3/3 live tests, ~85 ms

Example:

```json
{
  "action": "finance.sec_company_tickers_companies.get",
  "inputs": {}
}
```

### Every listed company with ticker, name and CIK number

`finance.sec_company_tickers_companies2.get` · `GET /files/company_tickers.json` · passed 3/3 live tests, ~121 ms

Example:

```json
{
  "action": "finance.sec_company_tickers_companies2.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://www.sec.gov.
Forms found: 10 (6 search).

