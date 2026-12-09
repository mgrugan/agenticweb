# Natural Resources Institute Finland (Luke) Statistics

Browse and search Finland's official agriculture, forestry and fishery statistics tables.

- **Category:** data
- **Website:** https://statdb.luke.fi/PxWeb/pxweb/en/LUKE/
- **API:** https://statdb.luke.fi
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List subject areas

`data.fi_luke_natural_reso_pxweb.get` · `GET /PxWeb/api/v1/en/LUKE/` · passed 3/3 live tests, ~500 ms

Example:

```json
{
  "action": "data.fi_luke_natural_reso_pxweb.get",
  "inputs": {}
}
```

### Search tables by word

`data.fi_luke_natural_reso_pxweb.search` · `GET /PxWeb/api/v1/en/LUKE` · passed 3/3 live tests, ~588 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"milk"` |

Example:

```json
{
  "action": "data.fi_luke_natural_reso_pxweb.search",
  "inputs": {
    "query": "milk"
  }
}
```

## Site map

Crawled 3 page(s) on https://statdb.luke.fi.
Forms found: 3 (0 search).

