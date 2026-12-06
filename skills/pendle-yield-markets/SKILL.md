# Pendle Yield Markets

Pendle, the market for trading future yield: active markets on a blockchain with their fixed rates, expiry dates and liquidity.

- **Category:** finance
- **Website:** https://api-v2.pendle.finance/core/docs
- **API:** https://api-v2.pendle.finance
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Active yield markets with implied rate, expiry and liquidity

`finance.pendle_yield_markets_yield.get` · `GET /core/v1/{chainId}/markets/active` · passed 3/3 live tests, ~131 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `chainId` | yes | integer | `1` |

Example:

```json
{
  "action": "finance.pendle_yield_markets_yield.get",
  "inputs": {
    "chainId": 1
  }
}
```

## Site map

Crawled 1 page(s) on https://api-v2.pendle.finance.

