# EXMO Market Data

EXMO crypto exchange: prices and 24-hour statistics for every pair, plus the list of currencies and trading rules.

- **Category:** finance
- **Website:** https://documenter.getpostman.com/view/10287440/SzYXWKPi
- **API:** https://api.exmo.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Price, 24-hour high, low and volume for every pair

`finance.exmo_market_data_prices.get` · `GET /v1.1/ticker` · passed 3/3 live tests, ~322 ms

Example:

```json
{
  "action": "finance.exmo_market_data_prices.get",
  "inputs": {}
}
```

### Trading rules and fees for every pair

`finance.exmo_market_data_reference.list` · `GET /v1.1/pair_settings` · passed 3/3 live tests, ~233 ms

Example:

```json
{
  "action": "finance.exmo_market_data_reference.list",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://documenter.getpostman.com.

## Not used

- `/v1.1/order_book`: failed live test: empty object

