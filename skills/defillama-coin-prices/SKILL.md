# DefiLlama Coin Prices

Current and historical token prices from DefiLlama, looked up by CoinGecko id or contract address.

- **Category:** finance
- **Website:** https://api-docs.defillama.com/
- **API:** https://coins.llama.fi
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Current price of one or more coins

`finance.defillama_coin_price_prices.get` · `GET /prices/current/{coins}` · passed 3/3 live tests, ~210 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `coins` | yes | string | `"coingecko:bitcoin,coingecko:ethereum"` |

Example:

```json
{
  "action": "finance.defillama_coin_price_prices.get",
  "inputs": {
    "coins": "coingecko:bitcoin,coingecko:ethereum"
  }
}
```

### Price of coins at a past moment

`finance.defillama_coin_price_prices2.get` · `GET /prices/historical/{timestamp}/{coins}` · passed 3/3 live tests, ~213 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `timestamp` | yes | integer | `1705276800` |
| `coins` | yes | string | `"coingecko:bitcoin"` |

Example:

```json
{
  "action": "finance.defillama_coin_price_prices2.get",
  "inputs": {
    "timestamp": 1705276800,
    "coins": "coingecko:bitcoin"
  }
}
```

### The block closest to a moment on a blockchain

`finance.defillama_coin_price_blocks.get` · `GET /block/{chain}/{timestamp}` · passed 3/3 live tests, ~208 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `chain` | yes | string | `"ethereum"` |
| `timestamp` | yes | integer | `1705276800` |

Example:

```json
{
  "action": "finance.defillama_coin_price_blocks.get",
  "inputs": {
    "chain": "ethereum",
    "timestamp": 1705276800
  }
}
```

## Site map

Crawled 3 page(s) on https://api-docs.defillama.com.
Publishes llms.txt.

