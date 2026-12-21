# Manifold Markets

Manifold, a play-money prediction market with questions on nearly everything: economics, technology, politics and science. Useful as a second opinion on the probability of an event.

- **Category:** finance
- **Website:** https://docs.manifold.markets/api
- **API:** https://api.manifold.markets
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Most recently created questions

`finance.manifold_markets_markets.list` · `GET /v0/markets` · passed 3/3 live tests, ~196 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.manifold_markets_markets.list",
  "inputs": {
    "limit": 5
  }
}
```

### Search questions by words, with current probability and trading volume

`finance.manifold_markets_search.search` · `GET /v0/search-markets` · passed 3/3 live tests, ~1842 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `term` | yes | string | `"fed"` |
| `limit` | yes | integer | `5` |
| `filter` | no | string |  |
| `sort` | no | string |  |

Example:

```json
{
  "action": "finance.manifold_markets_search.search",
  "inputs": {
    "term": "fed",
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.manifold.markets.

