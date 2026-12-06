# DefiLlama Stablecoins

Stablecoin market data: circulating supply and price of every stablecoin, supply by blockchain, and supply history.

- **Category:** finance
- **Website:** https://api-docs.defillama.com/
- **API:** https://stablecoins.llama.fi
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### All stablecoins with circulating supply and price

`finance.defillama_stablecoin_stablecoins.list` · `GET /stablecoins` · passed 3/3 live tests, ~338 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `includePrices` | no | boolean |  |

Example:

```json
{
  "action": "finance.defillama_stablecoin_stablecoins.list",
  "inputs": {}
}
```

### Total stablecoin supply on each blockchain

`finance.defillama_stablecoin_stablecoins2.list` · `GET /stablecoinchains` · passed 3/3 live tests, ~30 ms

Example:

```json
{
  "action": "finance.defillama_stablecoin_stablecoins2.list",
  "inputs": {}
}
```

### Daily supply history of one stablecoin across all chains

`finance.defillama_stablecoin_stablecoins.get` · `GET /stablecoincharts/all` · passed 3/3 live tests, ~331 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `stablecoin` | yes | integer | `1` |

Example:

```json
{
  "action": "finance.defillama_stablecoin_stablecoins.get",
  "inputs": {
    "stablecoin": 1
  }
}
```

## Site map

Crawled 3 page(s) on https://api-docs.defillama.com.
Publishes llms.txt.

