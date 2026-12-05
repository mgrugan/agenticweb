# BLM Admin State

Public records and map data published by BLM Admin State in the United States: Grand Canyon National Park, Access Tunnel 14994 LCR, Penstock 14994 2 LCR.

- **Category:** government
- **Website:** https://services.arcgis.com/sYBjPLGLPQvUC9uV/arcgis/rest/services
- **API:** https://services.arcgis.com/sYBjPLGLPQvUC9uV/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by BLM Admin State

`government.usgis_blm_admin_stat_services.list` · `GET /services` · passed 3/3 live tests, ~332 ms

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

### Grand Canyon National Park (BLM Admin State)

`government.usgis_blm_admin_stat_top1.get` · `GET /services/Grand_Canyon_National_Park/FeatureServer/0/query` · passed 3/3 live tests, ~138 ms

This data was selected and made as a separate layer out of the National Parks boundaries layer in original data sources.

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

### Access Tunnel 14994 LCR (BLM Admin State)

`government.usgis_blm_admin_stat_top2.get` · `GET /services/Access_Tunnel_14994/FeatureServer/0/query` · passed 3/3 live tests, ~132 ms

Proposed access tunnel digitized from Navajo Nation (NN) Little Colorado River Pumped Storage Project (PSP) proposal 14994.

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

### Penstock 14994 2 LCR (BLM Admin State)

`government.usgis_blm_admin_stat_top3.get` · `GET /services/Penstock_14994_2/FeatureServer/0/query` · passed 3/3 live tests, ~141 ms

Proposed project area digitized from Navajo Nation (NN) Little Colorado River Pumped Storage Project (PSP) proposal 14994.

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

`government.usgis_blm_admin_stat_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~87 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Grand_Canyon_National_Park"` |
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
    "service": "Grand_Canyon_National_Park",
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

