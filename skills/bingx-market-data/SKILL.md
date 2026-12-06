# BingX Market Data

BingX crypto exchange: spot prices and order books, plus mark price and funding rate for perpetual futures.

- **Category:** finance
- **Website:** https://bingx-api.github.io/docs/
- **API:** https://open-api.bingx.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### 24-hour price statistics for a spot pair

`finance.bingx_market_data_prices.get` · `GET /openApi/spot/v1/ticker/24hr` · passed 3/3 live tests, ~239 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTC-USDT"` |

Example:

```json
{
  "action": "finance.bingx_market_data_prices.get",
  "inputs": {
    "symbol": "BTC-USDT"
  }
}
```

### Mark price and current funding rate of a perpetual future

`finance.bingx_market_data_futures.get` · `GET /openApi/swap/v2/quote/premiumIndex` · passed 3/3 live tests, ~218 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTC-USDT"` |

Example:

```json
{
  "action": "finance.bingx_market_data_futures.get",
  "inputs": {
    "symbol": "BTC-USDT"
  }
}
```

### Order book for a spot pair

`finance.bingx_market_data_orderbook.get` · `GET /openApi/spot/v1/market/depth` · passed 3/3 live tests, ~216 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTC-USDT"` |
| `limit` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.bingx_market_data_orderbook.get",
  "inputs": {
    "symbol": "BTC-USDT",
    "limit": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://bingx-api.github.io.

