# National Bank of Georgia

Official Georgian lari exchange rates from the National Bank of Georgia, for today or a past date.

- **Category:** finance
- **Website:** https://nbg.gov.ge/en/monetary-policy/currency
- **API:** https://nbg.gov.ge
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Official lari exchange rates

`finance.nbg_georgia_rates_fx.get` · `GET /gw/api/ct/monetarypolicy/currencies/en/json` · passed 3/3 live tests, ~483 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `currencies` | no | string |  |
| `date` | no | string |  |

Example:

```json
{
  "action": "finance.nbg_georgia_rates_fx.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://nbg.gov.ge.
Forms found: 6 (0 search).

