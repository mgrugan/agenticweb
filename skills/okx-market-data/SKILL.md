# OKX Market Data

Live cryptocurrency market data from the OKX exchange: prices, candles, order books, index prices and perpetual funding rates.

- **Category:** finance
- **Website:** https://www.okx.com/docs-v5/en/#public-data-rest-api
- **API:** https://www.okx.com
- **robots.txt:** 232 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Last price, bid, ask and 24-hour statistics for an instrument

`finance.okx_market_data_market.get` · `GET /api/v5/market/ticker` · passed 3/3 live tests, ~246 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `instId` | yes | string | `"BTC-USDT"` |

Example:

```json
{
  "action": "finance.okx_market_data_market.get",
  "inputs": {
    "instId": "BTC-USDT"
  }
}
```

### Price candles for an instrument

`finance.okx_market_data_market.list` · `GET /api/v5/market/candles` · passed 3/3 live tests, ~178 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `instId` | yes | string | `"BTC-USDT"` |
| `bar` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "finance.okx_market_data_market.list",
  "inputs": {
    "instId": "BTC-USDT",
    "limit": 10
  }
}
```

### Order book for an instrument

`finance.okx_market_data_market2.list` · `GET /api/v5/market/books` · passed 3/3 live tests, ~204 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `instId` | yes | string | `"BTC-USDT"` |
| `sz` | no | integer |  |

Example:

```json
{
  "action": "finance.okx_market_data_market2.list",
  "inputs": {
    "instId": "BTC-USDT"
  }
}
```

### Index price for a pair

`finance.okx_market_data_market3.list` · `GET /api/v5/market/index-tickers` · passed 3/3 live tests, ~187 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `instId` | yes | string | `"BTC-USD"` |

Example:

```json
{
  "action": "finance.okx_market_data_market3.list",
  "inputs": {
    "instId": "BTC-USD"
  }
}
```

### Current funding rate of a perpetual swap

`finance.okx_market_data_derivatives.get` · `GET /api/v5/public/funding-rate` · passed 3/3 live tests, ~184 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `instId` | yes | string | `"BTC-USD-SWAP"` |

Example:

```json
{
  "action": "finance.okx_market_data_derivatives.get",
  "inputs": {
    "instId": "BTC-USD-SWAP"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.okx.com.
Publishes llms.txt.

