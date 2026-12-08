# Bank of Israel Rates

Official shekel exchange rates and the Bank of Israel's current interest rate.

- **Category:** finance
- **Website:** https://www.boi.org.il/en/economic-roles/financial-markets/exchange-rates/
- **API:** https://boi.org.il
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest shekel exchange rates for all published currencies

`finance.bank_of_israel_rates_fx.list` · `GET /PublicApi/GetExchangeRates` · passed 3/3 live tests, ~305 ms

Example:

```json
{
  "action": "finance.bank_of_israel_rates_fx.list",
  "inputs": {}
}
```

### Current Bank of Israel interest rate and next decision date

`finance.bank_of_israel_rates_rates.get` · `GET /PublicApi/GetInterest` · passed 3/3 live tests, ~354 ms

Example:

```json
{
  "action": "finance.bank_of_israel_rates_rates.get",
  "inputs": {}
}
```

### Latest shekel exchange rate for one currency

`finance.bank_of_israel_rates_fx.get` · `GET /PublicApi/GetExchangeRate` · passed 3/3 live tests, ~350 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `key` | yes | string | `"USD"` |

Example:

```json
{
  "action": "finance.bank_of_israel_rates_fx.get",
  "inputs": {
    "key": "USD"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.boi.org.il.

