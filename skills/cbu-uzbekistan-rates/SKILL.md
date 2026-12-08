# Central Bank of Uzbekistan Rates

Official Uzbek som exchange rates from the Central Bank of Uzbekistan, for today or a past date.

- **Category:** finance
- **Website:** https://cbu.uz/en/arkhiv-kursov-valyut/veb-masteram/
- **API:** https://cbu.uz
- **robots.txt:** 34 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest official som rates for all currencies

`finance.cbu_uzbekistan_rates_fx.get` · `GET /en/arkhiv-kursov-valyut/json/` · passed 3/3 live tests, ~1035 ms

Example:

```json
{
  "action": "finance.cbu_uzbekistan_rates_fx.get",
  "inputs": {}
}
```

### Official som rate of one currency on a given day

`finance.cbu_uzbekistan_rates_fx2.get` · `GET /en/arkhiv-kursov-valyut/json/{code}/{date}/` · passed 3/3 live tests, ~1209 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | string | `"USD"` |
| `date` | yes | string | `"2024-01-15"` |

Example:

```json
{
  "action": "finance.cbu_uzbekistan_rates_fx2.get",
  "inputs": {
    "code": "USD",
    "date": "2024-01-15"
  }
}
```

## Site map

Crawled 3 page(s) on https://cbu.uz.
Forms found: 18 (9 search).

