# Broward MPO GIS Department

Public records and map data published by Broward MPO GIS Department in the United States: BSAP Crash Data, View Layer Web Map WFL1, BrowardCounty.

- **Category:** government
- **Website:** https://services1.arcgis.com/vEO7zMZKFkKFr1Do/arcgis/rest/services
- **API:** https://services1.arcgis.com/vEO7zMZKFkKFr1Do/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Broward MPO GIS Department

`government.usgis_broward_mpo_gi_services.list` · `GET /services` · passed 3/3 live tests, ~303 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_broward_mpo_gi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### BSAP Crash Data (Broward MPO GIS Department)

`government.usgis_broward_mpo_gi_top1.get` · `GET /services/BSAP_Crash_Data/FeatureServer/0/query` · passed 3/3 live tests, ~207 ms

Individual crash locations for BSAP VZ. Uploaded 2024_11_06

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
  "action": "government.usgis_broward_mpo_gi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### View Layer Web Map WFL1 (Broward MPO GIS Department)

`government.usgis_broward_mpo_gi_top2.get` · `GET /services/View_Layer_Web_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~238 ms

Web map of all draft cost feasible projects in Broward County. No commenting or editing on this map.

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
  "action": "government.usgis_broward_mpo_gi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BrowardCounty (Broward MPO GIS Department)

`government.usgis_broward_mpo_gi_top3.get` · `GET /services/BrowardCounty/FeatureServer/1/query` · passed 3/3 live tests, ~151 ms

A general delineation of city limits of all municipalities and unincorporated areas in Broward County, Florida.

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
  "action": "government.usgis_broward_mpo_gi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Broward MPO GIS Department

`government.usgis_broward_mpo_gi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~179 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"BSAP_Crash_Data"` |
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
  "action": "government.usgis_broward_mpo_gi_rows.get",
  "inputs": {
    "service": "BSAP_Crash_Data",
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

