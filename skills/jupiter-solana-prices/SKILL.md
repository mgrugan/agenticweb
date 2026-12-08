# Jupiter Solana Prices

Current dollar price of any token on Solana from Jupiter, the network's main trading aggregator.

- **Category:** finance
- **Website:** https://dev.jup.ag/docs/price-api/
- **API:** https://lite-api.jup.ag
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Dollar price and 24-hour change for one or more tokens

`finance.jupiter_solana_price_prices.get` · `GET /price/v3` · passed 3/3 live tests, ~75 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ids` | yes | string | `"So11111111111111111111111111111111111111112"` |

Example:

```json
{
  "action": "finance.jupiter_solana_price_prices.get",
  "inputs": {
    "ids": "So11111111111111111111111111111111111111112"
  }
}
```

## Site map

Crawled 0 page(s) on https://dev.jup.ag.

