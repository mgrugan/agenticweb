# Swiss Federal Statistical Office STAT-TAB

List the Swiss official statistics cubes and read the dimensions and categories of any one of them.

- **Category:** government
- **Website:** https://www.bfs.admin.ch/bfs/en/home/services/recherche/stat-tab-online-data-search.html
- **API:** https://www.pxweb.bfs.admin.ch
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List all available statistics cubes

`government.swiss_fso_pxweb_statistics.get` · `GET /api/v1/en` · passed 3/3 live tests, ~615 ms

Example:

```json
{
  "action": "government.swiss_fso_pxweb_statistics.get",
  "inputs": {}
}
```

### Get the variables and categories of a cube

`government.swiss_fso_pxweb_statistics2.get` · `GET /api/v1/en/{cube}/{table}` · passed 3/3 live tests, ~1087 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `cube` | yes | string | `"px-x-0102010000_101"` |
| `table` | yes | string | `"px-x-0102010000_101.px"` |

Example:

```json
{
  "action": "government.swiss_fso_pxweb_statistics2.get",
  "inputs": {
    "cube": "px-x-0102010000_101",
    "table": "px-x-0102010000_101.px"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.bfs.admin.ch.

