# ArcGIS Hub Open Data Search

Search open geographic datasets published by governments and organisations on ArcGIS Hub.

- **Category:** data
- **Website:** https://hub.arcgis.com/api/search/definition/
- **API:** https://hub.arcgis.com
- **robots.txt:** 6 rules apply, crawl delay 60s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search open geographic datasets

`data.arcgis_hub_search_catalogue.search` · `GET /api/search/v1/collections/dataset/items` · passed 3/3 live tests, ~349 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"census"` |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "data.arcgis_hub_search_catalogue.search",
  "inputs": {
    "q": "census",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://hub.arcgis.com.

