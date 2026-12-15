# Serbian Dinar Exchange Rates

National Bank of Serbia dinar exchange rates (middle, buy and sell) served by the open Kurs project.

- **Category:** finance
- **Website:** https://kurs.resenje.org/doc/
- **API:** https://kurs.resenje.org
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Today's dinar rate for a currency

`finance.serbia_dinar_rates_fx.get` · `GET /api/v1/currencies/{code}/rates/today` · passed 3/3 live tests, ~311 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | string | `"usd"` |

Example:

```json
{
  "action": "finance.serbia_dinar_rates_fx.get",
  "inputs": {
    "code": "usd"
  }
}
```

### Dinar rate for a currency on a given day

`finance.serbia_dinar_rates_fx2.get` · `GET /api/v1/currencies/{code}/rates/{date}` · passed 3/3 live tests, ~414 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | string | `"eur"` |
| `date` | yes | string | `"2024-01-15"` |

Example:

```json
{
  "action": "finance.serbia_dinar_rates_fx2.get",
  "inputs": {
    "code": "eur",
    "date": "2024-01-15"
  }
}
```

## Site map

Crawled 1 page(s) on https://kurs.resenje.org.

