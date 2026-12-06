# CoinPaprika

Live cryptocurrency prices, market cap and 24-hour change for Bitcoin, Ethereum and thousands of other coins.

- **Category:** finance
- **Website:** https://api.coinpaprika.com
- **API:** https://api.coinpaprika.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Current price and market data for a coin

`finance.coinpaprika_crypto_p_prices.get` · `GET /v1/tickers/{coin_id}` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `coin_id` | yes | string | `"btc-bitcoin"` |

Example:

```json
{
  "action": "finance.coinpaprika_crypto_p_prices.get",
  "inputs": {
    "coin_id": "btc-bitcoin"
  }
}
```

### Find a coin's ID by name or symbol

`finance.coinpaprika_crypto_p_search.search` · `GET /v1/search/` · passed 3/3 live tests, ~111 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"solana"` |
| `c` | no | string |  |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "finance.coinpaprika_crypto_p_search.search",
  "inputs": {
    "q": "solana",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://api.coinpaprika.com.

