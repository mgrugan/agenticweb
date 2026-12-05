# LaGrange GIS

Public records and map data published by LaGrange GIS in the United States: Park Locator WFL1, Road Centerlines, County Boundary.

- **Category:** government
- **Website:** https://services.arcgis.com/V4Y8xIvXuYJiVZwF/arcgis/rest/services
- **API:** https://services.arcgis.com/V4Y8xIvXuYJiVZwF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by LaGrange GIS

`government.usgis_lagrange_gis_v_services.list` · `GET /services` · passed 3/3 live tests, ~193 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_lagrange_gis_v_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Park Locator WFL1 (LaGrange GIS)

`government.usgis_lagrange_gis_v_top1.get` · `GET /services/Park_Locator_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~148 ms

A map used in the Park Locator application to locate a park or recreation facility and obtain information about recreation activities in their community.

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
  "action": "government.usgis_lagrange_gis_v_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Road Centerlines (LaGrange GIS)

`government.usgis_lagrange_gis_v_top2.get` · `GET /services/Road_Centerlines/FeatureServer/0/query` · passed 3/3 live tests, ~731 ms

Road Centerlines within Troup County, Georgia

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
  "action": "government.usgis_lagrange_gis_v_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### County Boundary (LaGrange GIS)

`government.usgis_lagrange_gis_v_top3.get` · `GET /services/County_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~174 ms

Troup County, Georgia boundary including LaGrange, Hogansville and West Point city limits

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
  "action": "government.usgis_lagrange_gis_v_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by LaGrange GIS

`government.usgis_lagrange_gis_v_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~159 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Park_Locator_WFL1"` |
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
  "action": "government.usgis_lagrange_gis_v_rows.get",
  "inputs": {
    "service": "Park_Locator_WFL1",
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

