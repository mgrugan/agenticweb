# BLM Admin State

Public records and map data published by BLM Admin State in the United States: Subway X Hospital new WFL1, Data Dive madness WFL1, Capstone Analysis WFL1.

- **Category:** government
- **Website:** https://services6.arcgis.com/OO2s4OoyCZkYJ6oE/arcgis/rest/services
- **API:** https://services6.arcgis.com/OO2s4OoyCZkYJ6oE/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by BLM Admin State

`government.usgis_blm_admin_stat_services.list` · `GET /services` · passed 3/3 live tests, ~3551 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_blm_admin_stat_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Subway X Hospital new WFL1 (BLM Admin State)

`government.usgis_blm_admin_stat_top1.get` · `GET /services/Subway_X_Hospital___new_WFL1/FeatureServer/26/query` · passed 3/3 live tests, ~133 ms

hospital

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
  "action": "government.usgis_blm_admin_stat_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Data Dive madness WFL1 (BLM Admin State)

`government.usgis_blm_admin_stat_top2.get` · `GET /services/Data_Dive_madness_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

data4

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
  "action": "government.usgis_blm_admin_stat_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Capstone Analysis WFL1 (BLM Admin State)

`government.usgis_blm_admin_stat_top3.get` · `GET /services/Capstone_Analysis_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~155 ms

Capstone Analysis WFL1, published by BLM Admin State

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
  "action": "government.usgis_blm_admin_stat_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by BLM Admin State

`government.usgis_blm_admin_stat_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Subway_X_Hospital___new_WFL1"` |
| `layer` | yes | integer | `26` |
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
  "action": "government.usgis_blm_admin_stat_rows.get",
  "inputs": {
    "service": "Subway_X_Hospital___new_WFL1",
    "layer": 26,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

