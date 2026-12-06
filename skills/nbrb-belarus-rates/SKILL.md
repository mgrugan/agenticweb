# National Bank of Belarus

Official Belarusian ruble exchange rates and the refinancing rate from the National Bank of the Republic of Belarus.

- **Category:** finance
- **Website:** https://www.nbrb.by/apihelp/exrates
- **API:** https://api.nbrb.by
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### History of the refinancing rate

`finance.nbrb_belarus_rates_rates.get` · `GET /refinancingrate` · passed 3/3 live tests, ~358 ms

Example:

```json
{
  "action": "finance.nbrb_belarus_rates_rates.get",
  "inputs": {}
}
```

### Official ruble exchange rates for all currencies today

`finance.nbrb_belarus_rates_fx.list` · `GET /exrates/rates` · passed 3/3 live tests, ~344 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `periodicity` | yes | integer | `0` |

Example:

```json
{
  "action": "finance.nbrb_belarus_rates_fx.list",
  "inputs": {
    "periodicity": 0
  }
}
```

### Official ruble rate of one currency

`finance.nbrb_belarus_rates_fx.get` · `GET /exrates/rates/{code}` · passed 3/3 live tests, ~509 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | string | `"USD"` |
| `parammode` | yes | integer | `2` |

Example:

```json
{
  "action": "finance.nbrb_belarus_rates_fx.get",
  "inputs": {
    "code": "USD",
    "parammode": 2
  }
}
```

## Site map

Crawled 0 page(s) on https://www.nbrb.by.

