# DefiLlama TVL

How much money is locked in decentralised finance: total value locked (TVL) for every blockchain, with history.

- **Category:** finance
- **Website:** https://api-docs.defillama.com/
- **API:** https://api.llama.fi
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Current TVL of every blockchain

`finance.defillama_tvl_tvl.list` · `GET /v2/chains` · passed 3/3 live tests, ~56 ms

Example:

```json
{
  "action": "finance.defillama_tvl_tvl.list",
  "inputs": {}
}
```

### Daily TVL history of one blockchain

`finance.defillama_tvl_tvl.get` · `GET /v2/historicalChainTvl/{chain}` · passed 3/3 live tests, ~50 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `chain` | yes | string | `"Ethereum"` |

Example:

```json
{
  "action": "finance.defillama_tvl_tvl.get",
  "inputs": {
    "chain": "Ethereum"
  }
}
```

## Site map

Crawled 3 page(s) on https://api-docs.defillama.com.
Publishes llms.txt.

