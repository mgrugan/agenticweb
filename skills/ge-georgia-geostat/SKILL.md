# Georgia Geostat (PxWeb)

Browse and search statistics tables from the National Statistics Office of Georgia.

- **Category:** data
- **Website:** https://pc-axis.geostat.ge/PXWeb/pxweb/en/Database/
- **API:** https://pc-axis.geostat.ge
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List subject areas

`data.ge_georgia_geostat_pxweb.get` · `GET /PXWeb/api/v1/en/Database/` · passed 3/3 live tests, ~1252 ms

Example:

```json
{
  "action": "data.ge_georgia_geostat_pxweb.get",
  "inputs": {}
}
```

### Search tables by word

`data.ge_georgia_geostat_pxweb.search` · `GET /PXWeb/api/v1/en/Database` · passed 3/3 live tests, ~916 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"population"` |

Example:

```json
{
  "action": "data.ge_georgia_geostat_pxweb.search",
  "inputs": {
    "query": "population"
  }
}
```

## Site map

Crawled 3 page(s) on https://pc-axis.geostat.ge.
Forms found: 3 (0 search).

