# US Treasury Fiscal Data

Official US Treasury figures: the national debt to the penny and Treasury exchange rates.

- **Category:** finance
- **Website:** https://fiscaldata.treasury.gov/api-documentation/
- **API:** https://api.fiscaldata.treasury.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### US national debt (latest day first)

`finance.us_treasury_fiscal_d_debt.get` · `GET /services/api/fiscal_service/v2/accounting/od/debt_to_penny` · passed 3/3 live tests, ~233 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sort` | no | string |  |
| `page[size]` | no | integer |  |

Example:

```json
{
  "action": "finance.us_treasury_fiscal_d_debt.get",
  "inputs": {}
}
```

### Treasury reporting exchange rate for a currency

`finance.us_treasury_fiscal_d_rates.get` · `GET /services/api/fiscal_service/v1/accounting/od/rates_of_exchange` · passed 3/3 live tests, ~226 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `filter` | no | string |  |
| `sort` | no | string |  |
| `page[size]` | no | integer |  |

Example:

```json
{
  "action": "finance.us_treasury_fiscal_d_rates.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://fiscaldata.treasury.gov.

