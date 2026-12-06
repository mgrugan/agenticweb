# Binance Market Data

Live cryptocurrency market data from Binance's public data service: prices, 24-hour statistics, candles and order books.

- **Category:** finance
- **Website:** https://developers.binance.com/docs/binance-spot-api-docs/rest-api/market-data-endpoints
- **API:** https://data-api.binance.vision
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest price of a pair

`finance.binance_market_data_market.get` · `GET /api/v3/ticker/price` · passed 3/3 live tests, ~179 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTCUSDT"` |

Example:

```json
{
  "action": "finance.binance_market_data_market.get",
  "inputs": {
    "symbol": "BTCUSDT"
  }
}
```

### 24-hour price change statistics for a pair

`finance.binance_market_data_market2.get` · `GET /api/v3/ticker/24hr` · passed 3/3 live tests, ~157 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTCUSDT"` |

Example:

```json
{
  "action": "finance.binance_market_data_market2.get",
  "inputs": {
    "symbol": "BTCUSDT"
  }
}
```

### Order book for a pair

`finance.binance_market_data_market3.get` · `GET /api/v3/depth` · passed 3/3 live tests, ~156 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTCUSDT"` |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "finance.binance_market_data_market3.get",
  "inputs": {
    "symbol": "BTCUSDT",
    "limit": 10
  }
}
```

### Five-minute average price of a pair

`finance.binance_market_data_market4.get` · `GET /api/v3/avgPrice` · passed 3/3 live tests, ~142 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTCUSDT"` |

Example:

```json
{
  "action": "finance.binance_market_data_market4.get",
  "inputs": {
    "symbol": "BTCUSDT"
  }
}
```

### Price candles for a pair

`finance.binance_market_data_market.list` · `GET /api/v3/klines` · passed 3/3 live tests, ~246 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTCUSDT"` |
| `interval` | yes | string | `"1d"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "finance.binance_market_data_market.list",
  "inputs": {
    "symbol": "BTCUSDT",
    "interval": "1d",
    "limit": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://developers.binance.com.

