# HexaRate

Latest mid-market exchange rate between two currencies, for example US dollar to euro.

- **Category:** finance
- **Website:** https://hexarate.paikama.co/
- **API:** https://hexarate.paikama.co
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest rate from a base currency to a target

`finance.hexarate_fx_fx.get` · `GET /api/rates/latest/{base}` · passed 3/3 live tests, ~27 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `base` | yes | string | `"USD"` |
| `target` | yes | string | `"EUR"` |

Example:

```json
{
  "action": "finance.hexarate_fx_fx.get",
  "inputs": {
    "base": "USD",
    "target": "EUR"
  }
}
```

## Site map

Crawled 2 page(s) on https://hexarate.paikama.co.

