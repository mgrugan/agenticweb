# HTX (Huobi) Market Data

Live cryptocurrency prices and candles from the HTX exchange (formerly Huobi).

- **Category:** finance
- **Website:** https://www.htx.com/en-us/opend/newApiPages/
- **API:** https://api.huobi.pro
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Last price, best bid and ask and 24-hour statistics for a pair

`finance.htx_market_data_market.get` · `GET /market/detail/merged` · passed 3/3 live tests, ~250 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"btcusdt"` |

Example:

```json
{
  "action": "finance.htx_market_data_market.get",
  "inputs": {
    "symbol": "btcusdt"
  }
}
```

### Price candles for a pair

`finance.htx_market_data_market2.get` · `GET /market/history/kline` · passed 3/3 live tests, ~335 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"btcusdt"` |
| `period` | yes | string | `"1day"` |
| `size` | no | integer |  |

Example:

```json
{
  "action": "finance.htx_market_data_market2.get",
  "inputs": {
    "symbol": "btcusdt",
    "period": "1day"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.htx.com.

