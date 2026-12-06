# Utah Geospatial Resource Center

Search Utah statewide map datasets: parcels, addresses, roads, land ownership.

- **Category:** places
- **Website:** https://opendata.gis.utah.gov/
- **API:** https://opendata.gis.utah.gov
- **robots.txt:** 6 rules apply, crawl delay 60s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Utah datasets

`places.us_utah_geospatial_d_utah.search` · `GET /api/search/v1/collections/dataset/items` · passed 3/3 live tests, ~242 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"parcels"` |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "places.us_utah_geospatial_d_utah.search",
  "inputs": {
    "q": "parcels",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://opendata.gis.utah.gov.

