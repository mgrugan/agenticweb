# ExchangeRate.fun

Latest exchange rates for a chosen base currency such as USD.

- **Category:** finance
- **Website:** https://exchangerate.fun/
- **API:** https://api.exchangerate.fun
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest rates for a base currency

`finance.exchangerate_fun_fx.get` · `GET /latest` · passed 3/3 live tests, ~1488 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `base` | yes | string | `"USD"` |

Example:

```json
{
  "action": "finance.exchangerate_fun_fx.get",
  "inputs": {
    "base": "USD"
  }
}
```

## Site map

Crawled 3 page(s) on https://exchangerate.fun.

