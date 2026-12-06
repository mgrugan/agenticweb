# BLM Admin State

Public records and map data published by BLM Admin State in the United States: Utah Notices and Plans Polygons, Utah Solar Projects, Utah Solar ROW Polygons.

- **Category:** government
- **Website:** https://services3.arcgis.com/ZOm3lyRvRxR6535t/arcgis/rest/services
- **API:** https://services3.arcgis.com/ZOm3lyRvRxR6535t/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by BLM Admin State

`government.usgis_blm_admin_stat_services.list` · `GET /services` · passed 3/3 live tests, ~525 ms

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

### Utah Notices and Plans Polygons (BLM Admin State)

`government.usgis_blm_admin_stat_top1.get` · `GET /services/Utah_Notices_and_Plans_Polygons/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

Utah Notices and Plans Polygons, published by BLM Admin State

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

### Utah Solar Projects (BLM Admin State)

`government.usgis_blm_admin_stat_top2.get` · `GET /services/Utah_Solar_Projects/FeatureServer/0/query` · passed 3/3 live tests, ~70 ms

Utah Solar Projects, published by BLM Admin State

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

### Utah Solar ROW Polygons (BLM Admin State)

`government.usgis_blm_admin_stat_top3.get` · `GET /services/Utah_Solar_ROW_Polygons/FeatureServer/0/query` · passed 3/3 live tests, ~58 ms

Utah Solar ROW Polygons, published by BLM Admin State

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

`government.usgis_blm_admin_stat_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~5 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Utah_Notices_and_Plans_Polygons"` |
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
  "action": "government.usgis_blm_admin_stat_rows.get",
  "inputs": {
    "service": "Utah_Notices_and_Plans_Polygons",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

