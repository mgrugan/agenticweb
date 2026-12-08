# DigiFinex Market Data

DigiFinex crypto exchange: prices, order books and market listings.

- **Category:** finance
- **Website:** https://docs.digifinex.com/en-ww/spot/v3/rest.html
- **API:** https://openapi.digifinex.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest price and 24-hour statistics for a pair

`finance.digifinex_market_dat_prices.get` · `GET /v3/ticker` · passed 3/3 live tests, ~260 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"btc_usdt"` |

Example:

```json
{
  "action": "finance.digifinex_market_dat_prices.get",
  "inputs": {
    "symbol": "btc_usdt"
  }
}
```

### Order book for a pair

`finance.digifinex_market_dat_orderbook.get` · `GET /v3/order_book` · passed 3/3 live tests, ~286 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"btc_usdt"` |
| `limit` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.digifinex_market_dat_orderbook.get",
  "inputs": {
    "symbol": "btc_usdt",
    "limit": 5
  }
}
```

## Site map

Crawled 2 page(s) on https://docs.digifinex.com.

