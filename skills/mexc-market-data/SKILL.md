# MEXC Market Data

Live cryptocurrency prices and 24-hour statistics from the MEXC exchange.

- **Category:** finance
- **Website:** https://mexcdevelop.github.io/apidocs/spot_v3_en/
- **API:** https://api.mexc.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### 24-hour price statistics for a pair

`finance.mexc_market_data_market.get` · `GET /api/v3/ticker/24hr` · passed 3/3 live tests, ~185 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTCUSDT"` |

Example:

```json
{
  "action": "finance.mexc_market_data_market.get",
  "inputs": {
    "symbol": "BTCUSDT"
  }
}
```

### Latest price of a pair

`finance.mexc_market_data_market2.get` · `GET /api/v3/ticker/price` · passed 3/3 live tests, ~153 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTCUSDT"` |

Example:

```json
{
  "action": "finance.mexc_market_data_market2.get",
  "inputs": {
    "symbol": "BTCUSDT"
  }
}
```

### Price candles for a pair

`finance.mexc_market_data_market.list` · `GET /api/v3/klines` · passed 3/3 live tests, ~192 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTCUSDT"` |
| `interval` | yes | string | `"1d"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "finance.mexc_market_data_market.list",
  "inputs": {
    "symbol": "BTCUSDT",
    "interval": "1d",
    "limit": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://mexcdevelop.github.io.

