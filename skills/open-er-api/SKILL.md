# Open Exchange Rates (ER-API)

Daily exchange rates between about 160 world currencies.

- **Category:** finance
- **Website:** https://www.exchangerate-api.com/docs/free
- **API:** https://open.er-api.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest exchange rates for a base currency

`finance.open_er_api_fx.get` · `GET /v6/latest/{base}` · passed 3/3 live tests, ~127 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `base` | yes | string | `"USD"` |

Example:

```json
{
  "action": "finance.open_er_api_fx.get",
  "inputs": {
    "base": "USD"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.exchangerate-api.com.
Forms found: 3 (0 search).

