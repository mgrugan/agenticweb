# Pionex Market Data

Pionex crypto exchange: prices, order books and recent trades.

- **Category:** finance
- **Website:** https://pionex-doc.gitbook.io/apidocs
- **API:** https://api.pionex.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### 24-hour price statistics for a market

`finance.pionex_market_data_prices.list` · `GET /api/v1/market/tickers` · passed 3/3 live tests, ~164 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTC_USDT"` |

Example:

```json
{
  "action": "finance.pionex_market_data_prices.list",
  "inputs": {
    "symbol": "BTC_USDT"
  }
}
```

### Order book for a market

`finance.pionex_market_data_orderbook.get` · `GET /api/v1/market/depth` · passed 3/3 live tests, ~146 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTC_USDT"` |
| `limit` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.pionex_market_data_orderbook.get",
  "inputs": {
    "symbol": "BTC_USDT",
    "limit": 5
  }
}
```

### Most recent trades

`finance.pionex_market_data_trades.list` · `GET /api/v1/market/trades` · passed 3/3 live tests, ~168 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTC_USDT"` |
| `limit` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.pionex_market_data_trades.list",
  "inputs": {
    "symbol": "BTC_USDT",
    "limit": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://pionex-doc.gitbook.io.

