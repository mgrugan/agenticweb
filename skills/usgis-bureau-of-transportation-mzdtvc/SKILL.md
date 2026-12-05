# Bureau of Transportation

Public records and map data published by Bureau of Transportation in the United States: SEPTA Bus Rev Network Option 1 v2 WFL1, SEPTA Bus Rev Network Option 2 v2 WFL1, UTA Transit gdb.

- **Category:** government
- **Website:** https://services5.arcgis.com/MzDTvcMx2K6Svy8O/arcgis/rest/services
- **API:** https://services5.arcgis.com/MzDTvcMx2K6Svy8O/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Bureau of Transportation

`government.usgis_bureau_of_tran_services.list` · `GET /services` · passed 3/3 live tests, ~2491 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bureau_of_tran_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SEPTA Bus Rev Network Option 1 v2 WFL1 (Bureau of Transportation)

`government.usgis_bureau_of_tran_top1.get` · `GET /services/SEPTA_Bus_Rev_Network_Option_1_v2_WFL1/FeatureServer/3/query` · passed 3/3 live tests, ~98 ms

Scenario 1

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
  "action": "government.usgis_bureau_of_tran_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SEPTA Bus Rev Network Option 2 v2 WFL1 (Bureau of Transportation)

`government.usgis_bureau_of_tran_top2.get` · `GET /services/SEPTA_Bus_Rev_Network_Option_2_v2_WFL1/FeatureServer/4/query` · passed 3/3 live tests, ~90 ms

Scenario 2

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
  "action": "government.usgis_bureau_of_tran_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Bureau of Transportation

`government.usgis_bureau_of_tran_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~21 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SEPTA_Bus_Rev_Network_Option_1_v2_WFL1"` |
| `layer` | yes | integer | `3` |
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
  "action": "government.usgis_bureau_of_tran_rows.get",
  "inputs": {
    "service": "SEPTA_Bus_Rev_Network_Option_1_v2_WFL1",
    "layer": 3,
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

- `/services/UTA_Transit_gdb/FeatureServer/0/query`: failed live test: site returned an error

