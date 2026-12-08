# New York Fed Market Operations

Results of the New York Fed's daily open market operations: repo and reverse repo auctions, Treasury purchases, securities lending, and the size of the Fed's bond portfolio (SOMA).

- **Category:** finance
- **Website:** https://markets.newyorkfed.org/static/docs/markets-api.html
- **API:** https://markets.newyorkfed.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest repo and reverse repo operation results

`finance.nyfed_market_operati_repo.get` · `GET /api/rp/all/all/results/latest.json` · passed 3/3 live tests, ~209 ms

Example:

```json
{
  "action": "finance.nyfed_market_operati_repo.get",
  "inputs": {}
}
```

### Latest securities lending operation

`finance.nyfed_market_operati_securities_lending.get` · `GET /api/seclending/all/results/summary/latest.json` · passed 3/3 live tests, ~171 ms

Example:

```json
{
  "action": "finance.nyfed_market_operati_securities_lending.get",
  "inputs": {}
}
```

### Weekly history of the Fed's securities holdings (SOMA) by asset type

`finance.nyfed_market_operati_soma.get` · `GET /api/soma/summary.json` · passed 3/3 live tests, ~154 ms

Example:

```json
{
  "action": "finance.nyfed_market_operati_soma.get",
  "inputs": {}
}
```

### Most recent Treasury securities operations

`finance.nyfed_market_operati_treasury.get` · `GET /api/tsy/all/results/summary/last/{count}.json` · passed 3/3 live tests, ~194 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `count` | yes | integer | `3` |

Example:

```json
{
  "action": "finance.nyfed_market_operati_treasury.get",
  "inputs": {
    "count": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://markets.newyorkfed.org.

