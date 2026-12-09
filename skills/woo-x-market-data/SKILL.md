# WOO X Market Data

WOO X crypto exchange: market details, recent trades and funding rates for perpetual futures.

- **Category:** finance
- **Website:** https://docs.woox.io/
- **API:** https://api.woox.io
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Current funding rate of every perpetual future

`finance.woo_x_market_data_futures.list` · `GET /v1/public/funding_rates` · passed 3/3 live tests, ~249 ms

Example:

```json
{
  "action": "finance.woo_x_market_data_futures.list",
  "inputs": {}
}
```

### Trading rules for a market

`finance.woo_x_market_data_reference.get` · `GET /v1/public/info/{symbol}` · passed 3/3 live tests, ~258 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"SPOT_BTC_USDT"` |

Example:

```json
{
  "action": "finance.woo_x_market_data_reference.get",
  "inputs": {
    "symbol": "SPOT_BTC_USDT"
  }
}
```

### Most recent trades for a market

`finance.woo_x_market_data_trades.list` · `GET /v1/public/market_trades` · passed 3/3 live tests, ~196 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"SPOT_BTC_USDT"` |
| `limit` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.woo_x_market_data_trades.list",
  "inputs": {
    "symbol": "SPOT_BTC_USDT",
    "limit": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://docs.woox.io.

