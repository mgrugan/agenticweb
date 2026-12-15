# Hedera Mirror Node

The Hedera network through its public mirror node: HBAR supply, the network's HBAR-to-dollar exchange rate, and recent blocks and transactions.

- **Category:** finance
- **Website:** https://docs.hedera.com/hedera/sdks-and-apis/rest-api
- **API:** https://mainnet.mirrornode.hedera.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Released and total HBAR supply

`finance.hedera_mirror_node_chain.get` · `GET /api/v1/network/supply` · passed 3/3 live tests, ~67 ms

Example:

```json
{
  "action": "finance.hedera_mirror_node_chain.get",
  "inputs": {}
}
```

### The network's current and next HBAR-to-dollar exchange rate

`finance.hedera_mirror_node_chain2.get` · `GET /api/v1/network/exchangerate` · passed 3/3 live tests, ~56 ms

Example:

```json
{
  "action": "finance.hedera_mirror_node_chain2.get",
  "inputs": {}
}
```

### Most recent blocks

`finance.hedera_mirror_node_chain.list` · `GET /api/v1/blocks` · passed 3/3 live tests, ~152 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | yes | integer | `3` |
| `order` | yes | string | `"desc"` |

Example:

```json
{
  "action": "finance.hedera_mirror_node_chain.list",
  "inputs": {
    "limit": 3,
    "order": "desc"
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.hedera.com.
Publishes llms.txt.

