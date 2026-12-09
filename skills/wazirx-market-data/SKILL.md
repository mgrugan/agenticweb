# WazirX Market Data

Live cryptocurrency prices in Indian rupees from the WazirX exchange.

- **Category:** finance
- **Website:** https://docs.wazirx.com/
- **API:** https://api.wazirx.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### 24-hour statistics for a pair

`finance.wazirx_market_data_market.get` · `GET /sapi/v1/ticker/24hr` · passed 3/3 live tests, ~226 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"btcinr"` |

Example:

```json
{
  "action": "finance.wazirx_market_data_market.get",
  "inputs": {
    "symbol": "btcinr"
  }
}
```

## Site map

Crawled 1 page(s) on https://docs.wazirx.com.

