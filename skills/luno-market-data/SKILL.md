# Luno Market Data

Live cryptocurrency prices in South African rand and other local currencies from the Luno exchange.

- **Category:** finance
- **Website:** https://www.luno.com/en/developers/api
- **API:** https://api.luno.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Last trade, bid, ask and 24-hour volume for a pair

`finance.luno_market_data_market.get` · `GET /api/1/ticker` · passed 3/3 live tests, ~291 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pair` | yes | string | `"XBTZAR"` |

Example:

```json
{
  "action": "finance.luno_market_data_market.get",
  "inputs": {
    "pair": "XBTZAR"
  }
}
```

### Top of the order book for a pair

`finance.luno_market_data_market2.get` · `GET /api/1/orderbook_top` · passed 3/3 live tests, ~154 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pair` | yes | string | `"XBTZAR"` |

Example:

```json
{
  "action": "finance.luno_market_data_market2.get",
  "inputs": {
    "pair": "XBTZAR"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.luno.com.
Publishes llms.txt.

