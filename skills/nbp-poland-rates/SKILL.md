# National Bank of Poland Rates

Official Polish zloty exchange rates and gold prices from Narodowy Bank Polski, for today or any past date.

- **Category:** finance
- **Website:** https://api.nbp.pl/en.html
- **API:** https://api.nbp.pl
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Current exchange rates of all currencies against the zloty

`finance.nbp_poland_rates_fx.get` · `GET /api/exchangerates/tables/{table}/` · passed 3/3 live tests, ~1022 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `table` | yes | string | `"A"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "finance.nbp_poland_rates_fx.get",
  "inputs": {
    "table": "A",
    "format": "json"
  }
}
```

### Most recent NBP gold prices (zloty per gram)

`finance.nbp_poland_rates_gold.get` · `GET /api/cenyzlota/last/{count}/` · passed 3/3 live tests, ~314 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `count` | yes | integer | `5` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "finance.nbp_poland_rates_gold.get",
  "inputs": {
    "count": 5,
    "format": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://api.nbp.pl.

## Not used

- `/api/exchangerates/rates/{table}/{code}/last/{count}/`: needs too many specific identifiers
- `/api/exchangerates/rates/{table}/{code}/{date}/`: needs too many specific identifiers

