# Moldova Statistical Databank (PxWeb)

Browse the National Bureau of Statistics of Moldova's databases and their subject folders.

- **Category:** data
- **Website:** https://statbank.statistica.md/
- **API:** https://statbank.statistica.md
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List databases

`data.md_moldova_statbank_pxweb.get` · `GET /PxWeb/api/v1/en/` · passed 3/3 live tests, ~1113 ms

Example:

```json
{
  "action": "data.md_moldova_statbank_pxweb.get",
  "inputs": {}
}
```

### Folders in a database

`data.md_moldova_statbank_pxweb2.get` · `GET /PxWeb/api/v1/en/{database}` · passed 3/3 live tests, ~689 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `database` | yes | string | `"20 Populatia si procesele demografice"` |

Example:

```json
{
  "action": "data.md_moldova_statbank_pxweb2.get",
  "inputs": {
    "database": "20 Populatia si procesele demografice"
  }
}
```

## Site map

Crawled 3 page(s) on https://statbank.statistica.md.
Forms found: 3 (0 search).

