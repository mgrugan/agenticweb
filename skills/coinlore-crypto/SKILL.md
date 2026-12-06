# CoinLore Crypto Prices

Prices, market caps and trading venues for thousands of cryptocurrencies.

- **Category:** finance
- **Website:** https://www.coinlore.com/cryptocurrency-data-api
- **API:** https://api.coinlore.net
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Coins ranked by market cap with price and changes

`finance.coinlore_crypto_prices.list` · `GET /api/tickers/` · passed 3/3 live tests, ~146 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `start` | no | integer |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "finance.coinlore_crypto_prices.list",
  "inputs": {
    "limit": 10
  }
}
```

### Price and market data for one coin

`finance.coinlore_crypto_prices.get` · `GET /api/ticker/` · passed 3/3 live tests, ~171 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `90` |

Example:

```json
{
  "action": "finance.coinlore_crypto_prices.get",
  "inputs": {
    "id": 90
  }
}
```

### Exchanges and pairs where a coin trades

`finance.coinlore_crypto_markets.list` · `GET /api/coin/markets/` · passed 3/3 live tests, ~121 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `90` |

Example:

```json
{
  "action": "finance.coinlore_crypto_markets.list",
  "inputs": {
    "id": 90
  }
}
```

## Site map

Crawled 3 page(s) on https://www.coinlore.com.
Forms found: 6 (0 search).
Publishes llms.txt.

