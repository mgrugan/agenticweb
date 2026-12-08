# Statistics Åland ÅSUB (PxWeb)

Browse and search statistics tables for the Åland Islands.

- **Category:** data
- **Website:** https://pxweb.asub.ax/
- **API:** https://pxweb.asub.ax
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List subject areas

`data.ax_aland_asub_pxweb.get` · `GET /PXWeb/api/v1/en/Statistik/` · passed 3/3 live tests, ~517 ms

Example:

```json
{
  "action": "data.ax_aland_asub_pxweb.get",
  "inputs": {}
}
```

### Search tables by word

`data.ax_aland_asub_pxweb.search` · `GET /PXWeb/api/v1/en/Statistik` · passed 3/3 live tests, ~647 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"population"` |

Example:

```json
{
  "action": "data.ax_aland_asub_pxweb.search",
  "inputs": {
    "query": "population"
  }
}
```

## Site map

Crawled 1 page(s) on https://pxweb.asub.ax.

