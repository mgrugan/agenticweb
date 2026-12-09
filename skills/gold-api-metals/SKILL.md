# Gold

Live prices of gold, silver, platinum, palladium and copper in US dollars.

- **Category:** finance
- **Website:** https://gold-api.com/docs
- **API:** https://api.gold-api.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### List of supported symbols

`finance.gold_api_metals_metals.list` · `GET /symbols` · passed 3/3 live tests, ~150 ms

Example:

```json
{
  "action": "finance.gold_api_metals_metals.list",
  "inputs": {}
}
```

### Live price of a metal

`finance.gold_api_metals_metals.get` · `GET /price/{symbol}` · passed 3/3 live tests, ~296 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `symbol` | yes | string | `"XAU"` |

Example:

```json
{
  "action": "finance.gold_api_metals_metals.get",
  "inputs": {
    "symbol": "XAU"
  }
}
```

## Site map

Crawled 3 page(s) on https://gold-api.com.
Forms found: 1 (0 search).
Publishes llms.txt.

