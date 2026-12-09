# GSA CALC Labor Ceiling Rates

Hourly ceiling rates that US government contractors charge by job title (e.g. accountant, auditor), with vendor, experience and contract. A benchmark for professional fees.

- **Category:** business
- **Website:** https://open.gsa.gov/api/dx-calc-api/
- **API:** https://api.gsa.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search government contract labor rates by job title

`business.gsa_calc_rates_rates.search` · `GET /acquisition/calc/v3/api/ceilingrates/` · passed 3/3 live tests, ~360 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `keyword` | yes | string | `"accountant"` |
| `page_size` | no | integer | `3` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "business.gsa_calc_rates_rates.search",
  "inputs": {
    "keyword": "accountant",
    "page_size": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://open.gsa.gov.
Forms found: 2 (2 search).

