# NASA Earthdata (Common Metadata Repository)

Search NASA's catalogue of Earth-observation datasets and the individual satellite files within them.

- **Category:** science
- **Website:** https://cmr.earthdata.nasa.gov/search/site/docs/search/api.html
- **API:** https://cmr.earthdata.nasa.gov
- **robots.txt:** 19 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search datasets by keyword

`science.us_nasa_earthdata_cm_satellite.search` · `GET /search/collections.json` · passed 3/3 live tests, ~189 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `keyword` | yes | string | `"landsat"` |
| `page_size` | yes | integer | `3` |

Example:

```json
{
  "action": "science.us_nasa_earthdata_cm_satellite.search",
  "inputs": {
    "keyword": "landsat",
    "page_size": 3
  }
}
```

### List files in a dataset

`science.us_nasa_earthdata_cm_satellite.get` · `GET /search/granules.json` · passed 3/3 live tests, ~201 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `short_name` | yes | string | `"MOD09GA"` |
| `page_size` | yes | integer | `2` |

Example:

```json
{
  "action": "science.us_nasa_earthdata_cm_satellite.get",
  "inputs": {
    "short_name": "MOD09GA",
    "page_size": 2
  }
}
```

## Site map

Crawled 3 page(s) on https://cmr.earthdata.nasa.gov.

