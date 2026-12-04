# KuCoin Market Data

Live cryptocurrency market data from the KuCoin exchange: best bid and ask, 24-hour statistics, candles and fiat prices.

- **Category:** finance
- **Website:** https://www.kucoin.com/docs-new/rest/spot-trading/market-data/get-ticker
- **API:** https://api.kucoin.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Prices of coins in a fiat currency

`finance.kucoin_market_data_prices.list` · `GET /api/v1/prices` · passed 3/3 live tests, ~180 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `base` | no | string |  |
| `currencies` | no | string |  |

Example:

```json
{
  "action": "finance.kucoin_market_data_prices.list",
  "inputs": {}
}
```

### Last price and best bid and ask for a pair

`finance.kucoin_market_data_market.get` · `GET /api/v1/market/orderbook/level1` · passed 3/3 live tests, ~172 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTC-USDT"` |

Example:

```json
{
  "action": "finance.kucoin_market_data_market.get",
  "inputs": {
    "symbol": "BTC-USDT"
  }
}
```

### 24-hour statistics for a pair

`finance.kucoin_market_data_market.list` · `GET /api/v1/market/stats` · passed 3/3 live tests, ~166 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTC-USDT"` |

Example:

```json
{
  "action": "finance.kucoin_market_data_market.list",
  "inputs": {
    "symbol": "BTC-USDT"
  }
}
```

### Price candles for a pair

`finance.kucoin_market_data_market2.list` · `GET /api/v1/market/candles` · passed 3/3 live tests, ~174 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `type` | yes | string | `"1day"` |
| `symbol` | yes | string | `"BTC-USDT"` |

Example:

```json
{
  "action": "finance.kucoin_market_data_market2.list",
  "inputs": {
    "type": "1day",
    "symbol": "BTC-USDT"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.kucoin.com.
Publishes llms.txt.

