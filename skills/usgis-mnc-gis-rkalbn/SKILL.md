# MNC GIS

Public records and map data published by MNC GIS in the United States: Utilities, Land Use and Planning, Transportation.

- **Category:** government
- **Website:** https://services.arcgis.com/rkAlbNTwhepotWQn/arcgis/rest/services
- **API:** https://services.arcgis.com/rkAlbNTwhepotWQn/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by MNC GIS

`government.usgis_mnc_gis_rkalbn_services.list` · `GET /services` · passed 3/3 live tests, ~193 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mnc_gis_rkalbn_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Utilities (MNC GIS)

`government.usgis_mnc_gis_rkalbn_top1.get` · `GET /services/Utilities/FeatureServer/91/query` · passed 3/3 live tests, ~157 ms

Utility Layers for Public Web Map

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
  "action": "government.usgis_mnc_gis_rkalbn_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Land Use and Planning (MNC GIS)

`government.usgis_mnc_gis_rkalbn_top2.get` · `GET /services/Land_Use_and_Planning/FeatureServer/19/query` · passed 3/3 live tests, ~140 ms

One of the top level groups of public web map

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
  "action": "government.usgis_mnc_gis_rkalbn_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Transportation (MNC GIS)

`government.usgis_mnc_gis_rkalbn_top3.get` · `GET /services/Transportation/FeatureServer/88/query` · passed 3/3 live tests, ~126 ms

One of the top level groups of public web map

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
  "action": "government.usgis_mnc_gis_rkalbn_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by MNC GIS

`government.usgis_mnc_gis_rkalbn_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~114 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Utilities"` |
| `layer` | yes | integer | `91` |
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
  "action": "government.usgis_mnc_gis_rkalbn_rows.get",
  "inputs": {
    "service": "Utilities",
    "layer": 91,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

