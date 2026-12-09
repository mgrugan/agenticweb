# Frankfurter

Live and historical currency exchange rates published by the European Central Bank.

- **Category:** finance
- **Website:** https://frankfurter.dev
- **API:** https://api.frankfurter.dev
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest exchange rate between currencies

`finance.frankfurter_currency_rates.get` · `GET /v1/latest` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `from` | no | string |  |
| `to` | no | string |  |

Example:

```json
{
  "action": "finance.frankfurter_currency_rates.get",
  "inputs": {}
}
```

### List supported currencies

`finance.frankfurter_currency_currencies.list` · `GET /v1/currencies` · passed 3/3 live tests, ~19 ms

Example:

```json
{
  "action": "finance.frankfurter_currency_currencies.list",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://frankfurter.dev.
Publishes llms.txt.

