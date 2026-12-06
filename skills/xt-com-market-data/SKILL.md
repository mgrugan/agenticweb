# XT.COM Market Data

XT.COM crypto exchange: prices, 24-hour statistics and order books.

- **Category:** finance
- **Website:** https://doc.xt.com/
- **API:** https://sapi.xt.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### 24-hour price statistics for a pair

`finance.xt_market_data_prices.get` · `GET /v4/public/ticker/24h` · passed 3/3 live tests, ~224 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"btc_usdt"` |

Example:

```json
{
  "action": "finance.xt_market_data_prices.get",
  "inputs": {
    "symbol": "btc_usdt"
  }
}
```

### Latest price of a pair

`finance.xt_market_data_prices2.get` · `GET /v4/public/ticker/price` · passed 3/3 live tests, ~292 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"btc_usdt"` |

Example:

```json
{
  "action": "finance.xt_market_data_prices2.get",
  "inputs": {
    "symbol": "btc_usdt"
  }
}
```

### Order book for a pair

`finance.xt_market_data_orderbook.get` · `GET /v4/public/depth` · passed 3/3 live tests, ~282 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"btc_usdt"` |
| `limit` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.xt_market_data_orderbook.get",
  "inputs": {
    "symbol": "btc_usdt",
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://doc.xt.com.
OpenSearch: https://doc.xt.com/opensearch.xml

