# NYC GeoSearch (Planning Labs)

Geocode and autocomplete New York City addresses, returning borough, block and lot (BBL) and coordinates.

- **Category:** places
- **Website:** https://geosearch.planninglabs.nyc/docs/
- **API:** https://geosearch.planninglabs.nyc
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Geocode a New York City address

`places.us_nyc_geosearch_geocoding.search` · `GET /v2/search` · passed 3/3 live tests, ~303 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `text` | yes | string | `"120 broadway"` |
| `size` | yes | integer | `3` |

Example:

```json
{
  "action": "places.us_nyc_geosearch_geocoding.search",
  "inputs": {
    "text": "120 broadway",
    "size": 3
  }
}
```

### Autocomplete a partial address

`places.us_nyc_geosearch_geocoding2.search` · `GET /v2/autocomplete` · passed 3/3 live tests, ~227 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `text` | yes | string | `"120 broad"` |
| `size` | yes | integer | `3` |

Example:

```json
{
  "action": "places.us_nyc_geosearch_geocoding2.search",
  "inputs": {
    "text": "120 broad",
    "size": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://geosearch.planninglabs.nyc.

