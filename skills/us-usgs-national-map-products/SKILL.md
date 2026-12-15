# USGS National Map Download Catalogue (TNM Access)

List the national map datasets (elevation, hydrography, boundaries, imagery) and find downloadable files covering an area.

- **Category:** places
- **Website:** https://tnmaccess.nationalmap.gov/api/v1/docs
- **API:** https://tnmaccess.nationalmap.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List National Map datasets

`places.us_usgs_national_map_catalogue.list` · `GET /api/v1/datasets` · passed 3/3 live tests, ~258 ms

Example:

```json
{
  "action": "places.us_usgs_national_map_catalogue.list",
  "inputs": {}
}
```

### Find downloadable products for a dataset and bounding box

`places.us_usgs_national_map_catalogue2.list` · `GET /api/v1/products` · passed 3/3 live tests, ~4177 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `datasets` | yes | string | `"National Elevation Dataset (NED) 1 arc-second"` |
| `bbox` | yes | string | `"-105.1,39.6,-104.9,39.8"` |
| `max` | yes | integer | `3` |

Example:

```json
{
  "action": "places.us_usgs_national_map_catalogue2.list",
  "inputs": {
    "datasets": "National Elevation Dataset (NED) 1 arc-second",
    "bbox": "-105.1,39.6,-104.9,39.8",
    "max": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://tnmaccess.nationalmap.gov.

