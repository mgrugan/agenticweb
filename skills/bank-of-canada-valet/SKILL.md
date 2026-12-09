# Bank of Canada Valet

Official Bank of Canada data: daily Canadian dollar exchange rates, the policy interest rate, and thousands of other Canadian financial series.

- **Category:** finance
- **Website:** https://www.bankofcanada.ca/valet/docs
- **API:** https://www.bankofcanada.ca
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest daily exchange rates for all major currencies against the Canadian dollar

`finance.bank_of_canada_valet_fx.get` · `GET /valet/observations/group/FX_RATES_DAILY/json` · passed 3/3 live tests, ~152 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `recent` | yes | integer | `1` |

Example:

```json
{
  "action": "finance.bank_of_canada_valet_fx.get",
  "inputs": {
    "recent": 1
  }
}
```

### Name and description of a series

`finance.bank_of_canada_valet_series.get` · `GET /valet/series/{series}/json` · passed 3/3 live tests, ~140 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `series` | yes | string | `"FXUSDCAD"` |

Example:

```json
{
  "action": "finance.bank_of_canada_valet_series.get",
  "inputs": {
    "series": "FXUSDCAD"
  }
}
```

### Most recent values of a series

`finance.bank_of_canada_valet_series2.get` · `GET /valet/observations/{series}/json` · passed 3/3 live tests, ~177 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `series` | yes | string | `"FXUSDCAD"` |
| `recent` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.bank_of_canada_valet_series2.get",
  "inputs": {
    "series": "FXUSDCAD",
    "recent": 5
  }
}
```

### Values of a series between two dates

`finance.bank_of_canada_valet_series3.get` · `GET /valet/observations/{series}/json` · passed 3/3 live tests, ~238 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `series` | yes | string | `"FXUSDCAD"` |
| `start_date` | yes | string | `"2024-01-02"` |
| `end_date` | yes | string | `"2024-01-12"` |

Example:

```json
{
  "action": "finance.bank_of_canada_valet_series3.get",
  "inputs": {
    "series": "FXUSDCAD",
    "start_date": "2024-01-02",
    "end_date": "2024-01-12"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.bankofcanada.ca.

