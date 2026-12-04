# US Census TIGERweb Counties

Find the official US county name and FIPS/GEOID code by name, by state, or for a latitude/longitude point.

- **Category:** places
- **Website:** https://tigerweb.geo.census.gov/tigerwebmain/TIGERweb_restmapservice.html
- **API:** https://tigerweb.geo.census.gov
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find US counties by name or state FIPS code

`places.tigerweb_us_counties_fips.get` · `GET /arcgis/rest/services/TIGERweb/State_County/MapServer/1/query` · passed 3/3 live tests, ~112 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"NAME='Travis County'"` |
| `outFields` | yes | string | `"NAME,GEOID,STATE,COUNTY"` |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "places.tigerweb_us_counties_fips.get",
  "inputs": {
    "where": "NAME='Travis County'",
    "outFields": "NAME,GEOID,STATE,COUNTY",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Find the US county that contains a longitude/latitude point

`places.tigerweb_us_counties_fips2.get` · `GET /arcgis/rest/services/TIGERweb/State_County/MapServer/1/query` · passed 3/3 live tests, ~60 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `geometry` | yes | string | `"-97.74,30.27"` |
| `geometryType` | yes | string | `"esriGeometryPoint"` |
| `inSR` | yes | integer | `4326` |
| `spatialRel` | yes | string | `"esriSpatialRelIntersects"` |
| `outFields` | yes | string | `"NAME,GEOID,STATE,COUNTY"` |
| `returnGeometry` | yes | boolean | `false` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "places.tigerweb_us_counties_fips2.get",
  "inputs": {
    "geometry": "-97.74,30.27",
    "geometryType": "esriGeometryPoint",
    "inSR": 4326,
    "spatialRel": "esriSpatialRelIntersects",
    "outFields": "NAME,GEOID,STATE,COUNTY",
    "returnGeometry": false,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://tigerweb.geo.census.gov.

