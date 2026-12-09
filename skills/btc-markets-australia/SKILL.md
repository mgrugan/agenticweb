# BTC Markets Australia

Live cryptocurrency prices in Australian dollars from the BTC Markets exchange.

- **Category:** finance
- **Website:** https://docs.btcmarkets.net/
- **API:** https://api.btcmarkets.net
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Last price, bid, ask and 24-hour statistics for a market

`finance.btc_markets_australi_market.get` · `GET /v3/markets/{market}/ticker` · passed 3/3 live tests, ~266 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `market` | yes | string | `"BTC-AUD"` |

Example:

```json
{
  "action": "finance.btc_markets_australi_market.get",
  "inputs": {
    "market": "BTC-AUD"
  }
}
```

### Price candles for a market

`finance.btc_markets_australi_market2.get` · `GET /v3/markets/{market}/candles` · passed 3/3 live tests, ~265 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `market` | yes | string | `"BTC-AUD"` |
| `timeWindow` | no | string |  |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "finance.btc_markets_australi_market2.get",
  "inputs": {
    "market": "BTC-AUD",
    "limit": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://docs.btcmarkets.net.

