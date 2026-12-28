# BtcTurk Market Data

BtcTurk, Turkey's largest crypto exchange: prices in Turkish lira and USDT, order books and recent trades.

- **Category:** finance
- **Website:** https://docs.btcturk.com/
- **API:** https://api.btcturk.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest price, bid, ask, daily high, low and volume for a pair

`finance.btcturk_market_data_prices.get` · `GET /api/v2/ticker` · passed 3/3 live tests, ~369 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pairSymbol` | yes | string | `"BTCUSDT"` |

Example:

```json
{
  "action": "finance.btcturk_market_data_prices.get",
  "inputs": {
    "pairSymbol": "BTCUSDT"
  }
}
```

### Order book for a pair

`finance.btcturk_market_data_orderbook.get` · `GET /api/v2/orderbook` · passed 3/3 live tests, ~197 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pairSymbol` | yes | string | `"BTCTRY"` |
| `limit` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.btcturk_market_data_orderbook.get",
  "inputs": {
    "pairSymbol": "BTCTRY",
    "limit": 5
  }
}
```

### Most recent trades for a pair

`finance.btcturk_market_data_trades.list` · `GET /api/v2/trades` · passed 3/3 live tests, ~350 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pairSymbol` | yes | string | `"BTCTRY"` |
| `last` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.btcturk_market_data_trades.list",
  "inputs": {
    "pairSymbol": "BTCTRY",
    "last": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://docs.btcturk.com.
Publishes llms.txt.

