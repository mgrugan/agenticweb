# FEMA Geospatial Resource Center

Search FEMA map datasets: flood hazard layers, disaster declarations, shelters and risk indexes.

- **Category:** government
- **Website:** https://gis-fema.hub.arcgis.com/
- **API:** https://gis-fema.hub.arcgis.com
- **robots.txt:** 6 rules apply, crawl delay 60s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search FEMA datasets

`government.us_fema_geospatial_c_disaster.search` · `GET /api/search/v1/collections/dataset/items` · passed 3/3 live tests, ~254 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"flood"` |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "government.us_fema_geospatial_c_disaster.search",
  "inputs": {
    "q": "flood",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://gis-fema.hub.arcgis.com.

