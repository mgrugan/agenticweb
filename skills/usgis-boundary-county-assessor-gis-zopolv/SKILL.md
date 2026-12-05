# Boundary County Assessor/GIS

Public records and map data published by Boundary County Assessor/GIS in the United States: 1 publishToArcGisOnline base, 1 publishToArcGisOnline author roads.

- **Category:** government
- **Website:** https://services5.arcgis.com/ZopoLvPkBp5W7W8U/arcgis/rest/services
- **API:** https://services5.arcgis.com/ZopoLvPkBp5W7W8U/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Boundary County Assessor/GIS

`government.usgis_boundary_count_services.list` · `GET /services` · passed 3/3 live tests, ~158 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_boundary_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 1 publishToArcGisOnline base (Boundary County Assessor/GIS)

`government.usgis_boundary_count_top1.get` · `GET /services/1_publishToArcGisOnline_base/FeatureServer/0/query` · passed 3/3 live tests, ~183 ms

County base layers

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
  "action": "government.usgis_boundary_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Boundary County Assessor/GIS

`government.usgis_boundary_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~113 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"1_publishToArcGisOnline_base"` |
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
  "action": "government.usgis_boundary_count_rows.get",
  "inputs": {
    "service": "1_publishToArcGisOnline_base",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/1_publishToArcGisOnline_author_roads/FeatureServer/0/query`: failed live test: site returned an error

