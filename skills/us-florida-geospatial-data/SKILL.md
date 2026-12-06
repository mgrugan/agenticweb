# Florida Geospatial Open Data Portal

Search Florida statewide map datasets: parcels, flood zones, roads, boundaries.

- **Category:** places
- **Website:** https://geodata.floridagio.gov/
- **API:** https://geodata.floridagio.gov
- **robots.txt:** 6 rules apply, crawl delay 60s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Florida datasets

`places.us_florida_geospatia_florida.search` · `GET /api/search/v1/collections/dataset/items` · passed 3/3 live tests, ~295 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"parcels"` |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "places.us_florida_geospatia_florida.search",
  "inputs": {
    "q": "parcels",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://geodata.floridagio.gov.

