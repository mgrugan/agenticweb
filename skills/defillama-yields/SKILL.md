# DefiLlama Yields

History of the yield (APY) and size of a DeFi lending or staking pool.

- **Category:** finance
- **Website:** https://api-docs.defillama.com/
- **API:** https://yields.llama.fi
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Daily APY and TVL history of a pool

`finance.defillama_yields_yields.get` · `GET /chart/{pool}` · passed 3/3 live tests, ~346 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pool` | yes | string | `"747c1d2a-c668-4682-b9f9-296708a3dd90"` |

Example:

```json
{
  "action": "finance.defillama_yields_yields.get",
  "inputs": {
    "pool": "747c1d2a-c668-4682-b9f9-296708a3dd90"
  }
}
```

## Site map

Crawled 3 page(s) on https://api-docs.defillama.com.
Publishes llms.txt.

