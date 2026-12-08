# Wise Exchange Rates

The mid-market exchange rate used by Wise, the money transfer company: the live rate between two currencies and its recent history.

- **Category:** finance
- **Website:** https://wise.com/us/currency-converter/
- **API:** https://wise.com
- **robots.txt:** 14 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Current mid-market rate between two currencies

`finance.wise_exchange_rates_fx.get` · `GET /rates/live` · passed 3/3 live tests, ~138 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `source` | yes | string | `"USD"` |
| `target` | yes | string | `"EUR"` |

Example:

```json
{
  "action": "finance.wise_exchange_rates_fx.get",
  "inputs": {
    "source": "USD",
    "target": "EUR"
  }
}
```

### Recent daily or hourly rates between two currencies

`finance.wise_exchange_rates_fx2.get` · `GET /rates/history` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `source` | yes | string | `"USD"` |
| `target` | yes | string | `"EUR"` |
| `length` | yes | integer | `7` |
| `resolution` | yes | string | `"daily"` |
| `unit` | yes | string | `"day"` |

Example:

```json
{
  "action": "finance.wise_exchange_rates_fx2.get",
  "inputs": {
    "source": "USD",
    "target": "EUR",
    "length": 7,
    "resolution": "daily",
    "unit": "day"
  }
}
```

## Site map

Crawled 3 page(s) on https://wise.com.

