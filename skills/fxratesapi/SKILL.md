# FXRatesAPI

Live and historical exchange rates for world currencies, with a simple currency converter.

- **Category:** finance
- **Website:** https://fxratesapi.com/docs
- **API:** https://api.fxratesapi.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest exchange rates

`finance.fxratesapi_fx.get` · `GET /latest` · passed 3/3 live tests, ~130 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `base` | no | string |  |
| `currencies` | no | string |  |

Example:

```json
{
  "action": "finance.fxratesapi_fx.get",
  "inputs": {}
}
```

### List of supported currencies

`finance.fxratesapi_fx.list` · `GET /currencies` · passed 3/3 live tests, ~161 ms

Example:

```json
{
  "action": "finance.fxratesapi_fx.list",
  "inputs": {}
}
```

### Exchange rates on a past day

`finance.fxratesapi_fx2.get` · `GET /historical` · passed 3/3 live tests, ~140 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `date` | yes | string | `"2024-01-15"` |
| `base` | no | string |  |
| `currencies` | no | string |  |

Example:

```json
{
  "action": "finance.fxratesapi_fx2.get",
  "inputs": {
    "date": "2024-01-15"
  }
}
```

### Convert an amount from one currency to another

`finance.fxratesapi_fx3.get` · `GET /convert` · passed 3/3 live tests, ~151 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `from` | yes | string | `"USD"` |
| `to` | yes | string | `"EUR"` |
| `amount` | yes | number | `100` |

Example:

```json
{
  "action": "finance.fxratesapi_fx3.get",
  "inputs": {
    "from": "USD",
    "to": "EUR",
    "amount": 100
  }
}
```

## Site map

Crawled 1 page(s) on https://fxratesapi.com.

