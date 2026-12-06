# BlockCypher Blockchains

Current state of the Bitcoin, Litecoin, Dogecoin and Dash blockchains: height, latest block and fee levels.

- **Category:** finance
- **Website:** https://www.blockcypher.com/dev/bitcoin/
- **API:** https://api.blockcypher.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Height, latest block and fee levels of a blockchain

`finance.blockcypher_chains_network.get` · `GET /v1/{coin}/main` · passed 3/3 live tests, ~144 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `coin` | yes | string | `"btc"` |

Example:

```json
{
  "action": "finance.blockcypher_chains_network.get",
  "inputs": {
    "coin": "btc"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.blockcypher.com.

