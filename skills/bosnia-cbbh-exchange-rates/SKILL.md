# Central Bank of Bosnia and Herzegovina Exchange Rates

Official exchange rate list of the convertible mark against other currencies for a date.

- **Category:** finance
- **Website:** https://www.cbbh.ba/CurrencyExchange/
- **API:** https://www.cbbh.ba
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Exchange rate list for a date

`finance.bosnia_cbbh_exchange_fx.get` · `GET /CurrencyExchange/GetJson` · passed 3/3 live tests, ~323 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `date` | yes | string | `"01.02.2024"` |

Example:

```json
{
  "action": "finance.bosnia_cbbh_exchange_fx.get",
  "inputs": {
    "date": "01.02.2024"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.cbbh.ba.
Forms found: 6 (0 search).

