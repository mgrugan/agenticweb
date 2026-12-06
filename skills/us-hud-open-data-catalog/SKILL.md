# HUD Open Data Catalog

Search HUD's catalogue of housing datasets (rents, income limits, assisted housing, opportunity zones).

- **Category:** government
- **Website:** https://hudgis-hud.opendata.arcgis.com/
- **API:** https://hudgis-hud.opendata.arcgis.com
- **robots.txt:** 6 rules apply, crawl delay 60s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search HUD datasets

`government.us_hud_open_data_cat_housing.search` · `GET /api/search/v1/collections/dataset/items` · passed 3/3 live tests, ~348 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"fair market rent"` |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "government.us_hud_open_data_cat_housing.search",
  "inputs": {
    "q": "fair market rent",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://hudgis-hud.opendata.arcgis.com.

