# bitFlyer Market Data

Live cryptocurrency prices in Japanese yen from bitFlyer, one of Japan's largest exchanges.

- **Category:** finance
- **Website:** https://lightning.bitflyer.com/docs?lang=en
- **API:** https://api.bitflyer.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List of products

`finance.bitflyer_market_data_market.list` · `GET /v1/markets` · passed 3/3 live tests, ~257 ms

Example:

```json
{
  "action": "finance.bitflyer_market_data_market.list",
  "inputs": {}
}
```

### Last price, bid, ask and volume for a product

`finance.bitflyer_market_data_market.get` · `GET /v1/ticker` · passed 3/3 live tests, ~158 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `product_code` | yes | string | `"BTC_JPY"` |

Example:

```json
{
  "action": "finance.bitflyer_market_data_market.get",
  "inputs": {
    "product_code": "BTC_JPY"
  }
}
```

## Site map

Crawled 3 page(s) on https://lightning.bitflyer.com.
Forms found: 1 (0 search).

