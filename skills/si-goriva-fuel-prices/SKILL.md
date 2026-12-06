# Goriva.si (Slovenia fuel prices)

Fuel stations and current pump prices near a place in Slovenia.

- **Category:** finance
- **Website:** https://goriva.si/
- **API:** https://goriva.si
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Fuel stations and prices near a place

`finance.si_goriva_fuel_price_fuel.get` · `GET /api/v1/search/` · passed 3/3 live tests, ~335 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `position` | yes | string | `"Ljubljana"` |
| `radius` | yes | integer | `3000` |

Example:

```json
{
  "action": "finance.si_goriva_fuel_price_fuel.get",
  "inputs": {
    "position": "Ljubljana",
    "radius": 3000
  }
}
```

## Site map

Crawled 1 page(s) on https://goriva.si.

