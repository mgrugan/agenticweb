# WhiteBIT Market Data

WhiteBIT, a European crypto exchange: prices for every market, order books and asset details.

- **Category:** finance
- **Website:** https://docs.whitebit.com/public/http-v4/
- **API:** https://whitebit.com
- **robots.txt:** 76 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest price and 24-hour volume of every market

`finance.whitebit_market_data_prices.get` · `GET /api/v4/public/ticker` · passed 3/3 live tests, ~499 ms

Example:

```json
{
  "action": "finance.whitebit_market_data_prices.get",
  "inputs": {}
}
```

### Every asset with deposit and withdrawal status and limits

`finance.whitebit_market_data_reference.list` · `GET /api/v4/public/assets` · passed 3/3 live tests, ~364 ms

Example:

```json
{
  "action": "finance.whitebit_market_data_reference.list",
  "inputs": {}
}
```

### Order book for a market

`finance.whitebit_market_data_orderbook.get` · `GET /api/v4/public/orderbook/{market}` · passed 3/3 live tests, ~111 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `market` | yes | string | `"BTC_USDT"` |
| `limit` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.whitebit_market_data_orderbook.get",
  "inputs": {
    "market": "BTC_USDT",
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.whitebit.com.
Publishes llms.txt.

