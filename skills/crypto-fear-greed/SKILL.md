# Crypto Fear & Greed Index

The daily Crypto Fear & Greed Index from alternative.me, a widely quoted gauge of bitcoin market sentiment, plus basic market totals.

- **Category:** finance
- **Website:** https://alternative.me/crypto/fear-and-greed-index/#api
- **API:** https://api.alternative.me
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Fear & Greed Index for recent days

`finance.crypto_fear_greed_sentiment.get` · `GET /fng/` · passed 3/3 live tests, ~54 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "finance.crypto_fear_greed_sentiment.get",
  "inputs": {
    "limit": 5
  }
}
```

### Total crypto market cap, volume and bitcoin dominance

`finance.crypto_fear_greed_market.get` · `GET /v2/global/` · passed 3/3 live tests, ~89 ms

Example:

```json
{
  "action": "finance.crypto_fear_greed_market.get",
  "inputs": {}
}
```

### Top coins with price and market cap

`finance.crypto_fear_greed_market2.get` · `GET /v2/ticker/` · passed 3/3 live tests, ~136 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "finance.crypto_fear_greed_market2.get",
  "inputs": {
    "limit": 10
  }
}
```

## Site map

Crawled 3 page(s) on https://alternative.me.
Forms found: 1 (0 search).

