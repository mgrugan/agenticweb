# Czech National Bank Rates

Official Czech koruna exchange rates and the PRIBOR and CZEONIA interbank interest rates from the Czech National Bank.

- **Category:** finance
- **Website:** https://api.cnb.cz/cnbapi/swagger-ui.html
- **API:** https://api.cnb.cz
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Koruna exchange rates for main currencies, today or on a past date

`finance.cnb_czech_rates_fx.get` · `GET /cnbapi/exrates/daily` · passed 3/3 live tests, ~200 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `date` | no | string |  |
| `lang` | no | string |  |

Example:

```json
{
  "action": "finance.cnb_czech_rates_fx.get",
  "inputs": {}
}
```

### PRIBOR interbank rates by tenor

`finance.cnb_czech_rates_rates.get` · `GET /cnbapi/pribor/daily` · passed 3/3 live tests, ~290 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lang` | no | string |  |

Example:

```json
{
  "action": "finance.cnb_czech_rates_rates.get",
  "inputs": {}
}
```

### CZEONIA overnight rate

`finance.cnb_czech_rates_rates2.get` · `GET /cnbapi/czeonia/daily` · passed 3/3 live tests, ~287 ms

Example:

```json
{
  "action": "finance.cnb_czech_rates_rates2.get",
  "inputs": {}
}
```

### Month-end koruna rates for less common currencies

`finance.cnb_czech_rates_fx2.get` · `GET /cnbapi/fxrates/daily-month` · passed 3/3 live tests, ~203 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `yearMonth` | yes | string | `"2024-01"` |
| `lang` | no | string |  |

Example:

```json
{
  "action": "finance.cnb_czech_rates_fx2.get",
  "inputs": {
    "yearMonth": "2024-01"
  }
}
```

### Daily koruna rate of one currency during a month

`finance.cnb_czech_rates_fx3.get` · `GET /cnbapi/exrates/daily-currency-month` · passed 3/3 live tests, ~255 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `currency` | yes | string | `"USD"` |
| `yearMonth` | yes | string | `"2024-01"` |
| `lang` | no | string |  |

Example:

```json
{
  "action": "finance.cnb_czech_rates_fx3.get",
  "inputs": {
    "currency": "USD",
    "yearMonth": "2024-01"
  }
}
```

## Site map

Crawled 1 page(s) on https://api.cnb.cz.

