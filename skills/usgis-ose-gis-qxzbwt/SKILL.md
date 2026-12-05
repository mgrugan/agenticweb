# OSE GIS

Public records and map data published by OSE GIS in the United States: OSE Declared GW Basins with Extensions, NM Irrigation Districts, OSE District Boundary.

- **Category:** government
- **Website:** https://services2.arcgis.com/qXZbWTdPDbTjl7Dy/arcgis/rest/services
- **API:** https://services2.arcgis.com/qXZbWTdPDbTjl7Dy/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by OSE GIS

`government.usgis_ose_gis_qxzbwt_services.list` · `GET /services` · passed 3/3 live tests, ~523 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ose_gis_qxzbwt_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### OSE Declared GW Basins with Extensions (OSE GIS)

`government.usgis_ose_gis_qxzbwt_top1.get` · `GET /services/GroundwaterBasinsALL/FeatureServer/0/query` · passed 3/3 live tests, ~64 ms

Administrative management areas and their respective administrative rules are defined by the declared basin boundaries.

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
  "action": "government.usgis_ose_gis_qxzbwt_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NM Irrigation Districts (OSE GIS)

`government.usgis_ose_gis_qxzbwt_top2.get` · `GET /services/NM_Irrigation_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~75 ms

This represents the boundaries of the irrigation and conservancy districts within NM.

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
  "action": "government.usgis_ose_gis_qxzbwt_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OSE District Boundary (OSE GIS)

`government.usgis_ose_gis_qxzbwt_top3.get` · `GET /services/OSE_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~75 ms

This depicts the boundaries of the New Mexico Office of the State Engineer Adminstrative Districts.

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
  "action": "government.usgis_ose_gis_qxzbwt_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by OSE GIS

`government.usgis_ose_gis_qxzbwt_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~39 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"GroundwaterBasinsALL"` |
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
  "action": "government.usgis_ose_gis_qxzbwt_rows.get",
  "inputs": {
    "service": "GroundwaterBasinsALL",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

