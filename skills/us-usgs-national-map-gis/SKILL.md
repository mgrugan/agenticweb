# USGS National Map: Place Names and Government Units

Look up official US place names (GNIS) and county, state and congressional district records from the National Map GIS server.

- **Category:** places
- **Website:** https://carto.nationalmap.gov/arcgis/rest/services
- **API:** https://carto.nationalmap.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find populated places by name or state (GNIS)

`places.us_usgs_national_map_gnis.get` · `GET /arcgis/rest/services/geonames/MapServer/3/query` · passed 3/3 live tests, ~781 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"gaz_name='Dover' AND state_alpha='DE'"` |
| `outFields` | yes | string | `"gaz_id,gaz_name,gaz_featureclass,state_alpha,county_name"` |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `3` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "places.us_usgs_national_map_gnis.get",
  "inputs": {
    "where": "gaz_name='Dover' AND state_alpha='DE'",
    "outFields": "gaz_id,gaz_name,gaz_featureclass,state_alpha,county_name",
    "returnGeometry": false,
    "resultRecordCount": 3,
    "f": "json"
  }
}
```

### List counties or county equivalents

`places.us_usgs_national_map_counties.get` · `GET /arcgis/rest/services/govunits/MapServer/23/query` · passed 3/3 live tests, ~601 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"state_name='Delaware'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `3` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "places.us_usgs_national_map_counties.get",
  "inputs": {
    "where": "state_name='Delaware'",
    "outFields": "*",
    "returnGeometry": false,
    "resultRecordCount": 3,
    "f": "json"
  }
}
```

### List congressional districts

`places.us_usgs_national_map_congress.get` · `GET /arcgis/rest/services/govunits/MapServer/41/query` · passed 3/3 live tests, ~457 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"state_name='Delaware'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `3` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "places.us_usgs_national_map_congress.get",
  "inputs": {
    "where": "state_name='Delaware'",
    "outFields": "*",
    "returnGeometry": false,
    "resultRecordCount": 3,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://carto.nationalmap.gov.
Forms found: 1 (0 search).

