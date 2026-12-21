# USGS National Map Download Catalogue (TNM Access)

List the national map datasets (elevation, hydrography, boundaries, imagery) and find downloadable files covering an area.

- **Category:** places
- **Website:** https://tnmaccess.nationalmap.gov/api/v1/docs
- **API:** https://tnmaccess.nationalmap.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List National Map datasets

`places.us_usgs_national_map_catalogue.list` · `GET /api/v1/datasets` · passed 3/3 live tests, ~241 ms

Example:

```json
{
  "action": "places.us_usgs_national_map_catalogue.list",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://tnmaccess.nationalmap.gov.

## Not used

- `/api/v1/products`: failed live test: timeout

