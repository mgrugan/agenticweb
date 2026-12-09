# Phemex Market Data

Phemex crypto exchange: 24-hour statistics for spot markets.

- **Category:** finance
- **Website:** https://phemex-docs.github.io/
- **API:** https://api.phemex.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### 24-hour price statistics for a spot market (prices are scaled by 100,000,000)

`finance.phemex_market_data_prices.get` · `GET /md/spot/ticker/24hr` · passed 3/3 live tests, ~295 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"sBTCUSDT"` |

Example:

```json
{
  "action": "finance.phemex_market_data_prices.get",
  "inputs": {
    "symbol": "sBTCUSDT"
  }
}
```

## Site map

Crawled 1 page(s) on https://phemex-docs.github.io.

