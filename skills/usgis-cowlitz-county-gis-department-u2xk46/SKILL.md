# Cowlitz County GIS Department

Public records and map data published by Cowlitz County GIS Department in the United States: County Roads, Copy Sections, County Boundary.

- **Category:** government
- **Website:** https://services2.arcgis.com/U2xK46wqV8LFc4DT/arcgis/rest/services
- **API:** https://services2.arcgis.com/U2xK46wqV8LFc4DT/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Cowlitz County GIS Department

`government.usgis_cowlitz_county_services.list` · `GET /services` · passed 3/3 live tests, ~411 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_cowlitz_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### County Roads (Cowlitz County GIS Department)

`government.usgis_cowlitz_county_top1.get` · `GET /services/County_Roads/FeatureServer/17/query` · passed 3/3 live tests, ~100 ms

Roads for Public Works Inspections

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_cowlitz_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### County Boundary (Cowlitz County GIS Department)

`government.usgis_cowlitz_county_top3.get` · `GET /services/County_Boundary/FeatureServer/20/query` · passed 3/3 live tests, ~129 ms

Graphic representation of Cowlitz counties Political boundary for use in establishing extents of other political boundaries within Cowlitz County.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_cowlitz_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Cowlitz County GIS Department

`government.usgis_cowlitz_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~75 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"County_Roads"` |
| `layer` | yes | integer | `17` |
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_cowlitz_county_rows.get",
  "inputs": {
    "service": "County_Roads",
    "layer": 17,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/Copy_Sections/FeatureServer/4/query`: failed live test: site returned an error

