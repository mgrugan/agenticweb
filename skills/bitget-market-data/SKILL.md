# Bitget Market Data

Live cryptocurrency prices, candles and 24-hour statistics from the Bitget exchange.

- **Category:** finance
- **Website:** https://www.bitget.com/api-doc/spot/market/Get-Tickers
- **API:** https://api.bitget.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Last price and 24-hour statistics for a pair

`finance.bitget_market_data_market.list` · `GET /api/v2/spot/market/tickers` · passed 3/3 live tests, ~207 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTCUSDT"` |

Example:

```json
{
  "action": "finance.bitget_market_data_market.list",
  "inputs": {
    "symbol": "BTCUSDT"
  }
}
```

### Price candles for a pair

`finance.bitget_market_data_market2.list` · `GET /api/v2/spot/market/candles` · passed 3/3 live tests, ~206 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTCUSDT"` |
| `granularity` | yes | string | `"1day"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "finance.bitget_market_data_market2.list",
  "inputs": {
    "symbol": "BTCUSDT",
    "granularity": "1day",
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.bitget.com.
Publishes llms.txt.

