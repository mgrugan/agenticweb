# ExchangeRate-API Open Rates

Latest daily exchange rates from one base currency to about 160 others.

- **Category:** finance
- **Website:** https://www.exchangerate-api.com/docs/free
- **API:** https://api.exchangerate-api.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest exchange rates for a base currency

`finance.exchangerate_api_ope_fx.get` · `GET /v4/latest/{base}` · passed 3/3 live tests, ~164 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `base` | yes | string | `"EUR"` |

Example:

```json
{
  "action": "finance.exchangerate_api_ope_fx.get",
  "inputs": {
    "base": "EUR"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.exchangerate-api.com.
Forms found: 3 (0 search).

