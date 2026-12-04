# Bithumb Market Data

Live cryptocurrency prices in Korean won from the Bithumb exchange.

- **Category:** finance
- **Website:** https://apidocs.bithumb.com/
- **API:** https://api.bithumb.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Current price and 24-hour statistics for a pair

`finance.bithumb_market_data_market.get` · `GET /public/ticker/{pair}` · passed 3/3 live tests, ~188 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pair` | yes | string | `"BTC_KRW"` |

Example:

```json
{
  "action": "finance.bithumb_market_data_market.get",
  "inputs": {
    "pair": "BTC_KRW"
  }
}
```

### Order book for a pair

`finance.bithumb_market_data_market2.get` · `GET /public/orderbook/{pair}` · passed 3/3 live tests, ~190 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pair` | yes | string | `"BTC_KRW"` |
| `count` | no | integer | `5` |

Example:

```json
{
  "action": "finance.bithumb_market_data_market2.get",
  "inputs": {
    "pair": "BTC_KRW",
    "count": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://apidocs.bithumb.com.
Publishes llms.txt.

