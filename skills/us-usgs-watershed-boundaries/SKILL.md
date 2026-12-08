# USGS Watershed Boundary Dataset

Look up US hydrologic units (watershed regions and their HUC codes) by state or code.

- **Category:** science
- **Website:** https://hydro.nationalmap.gov/arcgis/rest/services/wbd/MapServer
- **API:** https://hydro.nationalmap.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Query 2-digit hydrologic regions

`science.us_usgs_watershed_bo_watersheds.get` · `GET /arcgis/rest/services/wbd/MapServer/1/query` · passed 3/3 live tests, ~237 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"states LIKE '%DE%'"` |
| `outFields` | yes | string | `"huc2,name,areasqkm,states"` |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `3` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "science.us_usgs_watershed_bo_watersheds.get",
  "inputs": {
    "where": "states LIKE '%DE%'",
    "outFields": "huc2,name,areasqkm,states",
    "returnGeometry": false,
    "resultRecordCount": 3,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://hydro.nationalmap.gov.
Forms found: 1 (0 search).

