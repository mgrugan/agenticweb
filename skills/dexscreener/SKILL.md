# DEX Screener

Prices, liquidity and volume of tokens trading on decentralised exchanges across many blockchains.

- **Category:** finance
- **Website:** https://docs.dexscreener.com/api/reference
- **API:** https://api.dexscreener.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search trading pairs by token name, symbol or address

`finance.dexscreener_dex.search` · `GET /latest/dex/search` · passed 3/3 live tests, ~27 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"WETH USDC"` |

Example:

```json
{
  "action": "finance.dexscreener_dex.search",
  "inputs": {
    "q": "WETH USDC"
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.dexscreener.com.
OpenSearch: https://docs.dexscreener.com/~gitbook/opensearch.xml
Publishes llms.txt.

