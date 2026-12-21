# PC GIS

Public records and map data published by PC GIS in the United States: PutnamCountyDispatchLayer, Misc ReferenceMap, Miscellaneous.

- **Category:** government
- **Website:** https://services1.arcgis.com/YZc1OyqL6jbIOeOv/arcgis/rest/services
- **API:** https://services1.arcgis.com/YZc1OyqL6jbIOeOv/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by PC GIS

`government.usgis_pc_gis_yzc1oy_services.list` · `GET /services` · passed 3/3 live tests, ~289 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_pc_gis_yzc1oy_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PutnamCountyDispatchLayer (PC GIS)

`government.usgis_pc_gis_yzc1oy_top1.get` · `GET /services/PutnamCountyDispatchLayer/FeatureServer/0/query` · passed 3/3 live tests, ~50 ms

Layer for PCSO dispatch use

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
  "action": "government.usgis_pc_gis_yzc1oy_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Misc ReferenceMap (PC GIS)

`government.usgis_pc_gis_yzc1oy_top2.get` · `GET /services/Misc_ReferenceMap/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

Misc data for Reference Map Only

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
  "action": "government.usgis_pc_gis_yzc1oy_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Miscellaneous (PC GIS)

`government.usgis_pc_gis_yzc1oy_top3.get` · `GET /services/Miscellaneous/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

Misc. data for Reference Map only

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
  "action": "government.usgis_pc_gis_yzc1oy_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by PC GIS

`government.usgis_pc_gis_yzc1oy_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~9 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PutnamCountyDispatchLayer"` |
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
  "action": "government.usgis_pc_gis_yzc1oy_rows.get",
  "inputs": {
    "service": "PutnamCountyDispatchLayer",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

