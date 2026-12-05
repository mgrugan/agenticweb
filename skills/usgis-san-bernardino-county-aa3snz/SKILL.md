# San Bernardino County

Public records and map data published by San Bernardino County in the United States: San Bernardino County Boundary, TENS AREA STATUS WFL1, Road Closures (Public).

- **Category:** government
- **Website:** https://services.arcgis.com/aA3snZwJfFkVyDuP/arcgis/rest/services
- **API:** https://services.arcgis.com/aA3snZwJfFkVyDuP/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by San Bernardino County

`government.usgis_san_bernardino_services.list` · `GET /services` · passed 3/3 live tests, ~1938 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_san_bernardino_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### San Bernardino County Boundary (San Bernardino County)

`government.usgis_san_bernardino_top1.get` · `GET /services/SBCoBoundary/FeatureServer/0/query` · passed 3/3 live tests, ~42 ms

County of San Bernardino Boundary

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
  "action": "government.usgis_san_bernardino_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TENS AREA STATUS WFL1 (San Bernardino County)

`government.usgis_san_bernardino_top2.get` · `GET /services/TENS_AREA_STATUS_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~115 ms

Status of current predefined TENS areas.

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
  "action": "government.usgis_san_bernardino_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Road Closures (Public) (San Bernardino County)

`government.usgis_san_bernardino_top3.get` · `GET /services/RoadClosures_dashboard_ab508cef4b51423aa6fde7edfa62743e/FeatureServer/0/query` · passed 3/3 live tests, ~135 ms

A feature layer view used to monitor current, planned, and past road blocks, closures, and detour routes.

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
  "action": "government.usgis_san_bernardino_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by San Bernardino County

`government.usgis_san_bernardino_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SBCoBoundary"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_san_bernardino_rows.get",
  "inputs": {
    "service": "SBCoBoundary",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

