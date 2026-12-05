# Florence County

Public records and map data published by Florence County in the United States: FutureLandUse, Crime Data Cleaned, Public Crime Data 2018.

- **Category:** government
- **Website:** https://services1.arcgis.com/otEVSGO5ESloTE5q/arcgis/rest/services
- **API:** https://services1.arcgis.com/otEVSGO5ESloTE5q/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Florence County

`government.usgis_florence_count_services.list` · `GET /services` · passed 3/3 live tests, ~750 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_florence_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### FutureLandUse (Florence County)

`government.usgis_florence_count_top1.get` · `GET /services/FutureLandUse/FeatureServer/0/query` · passed 3/3 live tests, ~94 ms

Future Land Use Layer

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
  "action": "government.usgis_florence_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Crime Data Cleaned (Florence County)

`government.usgis_florence_count_top2.get` · `GET /services/Crime_2017_Data_Cleaned/FeatureServer/0/query` · passed 3/3 live tests, ~103 ms

crime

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
  "action": "government.usgis_florence_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public Crime Data 2018 (Florence County)

`government.usgis_florence_count_top3.get` · `GET /services/Public_Crime_Data_2018/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

pulic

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
  "action": "government.usgis_florence_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Florence County

`government.usgis_florence_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~647 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"FutureLandUse"` |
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
  "action": "government.usgis_florence_count_rows.get",
  "inputs": {
    "service": "FutureLandUse",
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

