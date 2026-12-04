# Coinranking

Cryptocurrency rankings with prices, market caps and 24-hour changes.

- **Category:** finance
- **Website:** https://developers.coinranking.com/api/documentation
- **API:** https://api.coinranking.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Coins ranked by market cap

`finance.coinranking_crypto_prices.list` · `GET /v2/coins` · passed 3/3 live tests, ~156 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "finance.coinranking_crypto_prices.list",
  "inputs": {
    "limit": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://developers.coinranking.com.

