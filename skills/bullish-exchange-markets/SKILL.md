# Bullish Exchange

Market data from the US-listed Bullish crypto exchange: last price, best bid and ask, 24-hour volume and funding for a market.

- **Category:** finance
- **Website:** https://api.exchange.bullish.com/docs/api/rest/
- **API:** https://api.exchange.bullish.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Current tick for a market

`finance.bullish_exchange_mar_crypto.get` · `GET /trading-api/v1/markets/{symbol}/tick` · passed 3/3 live tests, ~1040 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"BTCUSD"` |

Example:

```json
{
  "action": "finance.bullish_exchange_mar_crypto.get",
  "inputs": {
    "symbol": "BTCUSD"
  }
}
```

## Site map

Crawled 1 page(s) on https://api.exchange.bullish.com.

