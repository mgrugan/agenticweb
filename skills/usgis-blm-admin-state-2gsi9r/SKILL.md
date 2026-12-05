# BLM Admin State.

Public records and map data published by BLM Admin State. in the United States: Colorado River Lower Basin US States, Colorado River Upper Basin US States, Colorado River Basin Lower Basin WRAFinal.

- **Category:** government
- **Website:** https://services9.arcgis.com/2Gsi9RRor9I3ryL1/arcgis/rest/services
- **API:** https://services9.arcgis.com/2Gsi9RRor9I3ryL1/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by BLM Admin State

`government.usgis_blm_admin_stat_services.list` · `GET /services` · passed 3/3 live tests, ~150 ms

List the map data services published by BLM Admin State.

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

### Colorado River Lower Basin US States (BLM Admin State.)

`government.usgis_blm_admin_stat_top1.get` · `GET /services/Colorado_River_Lower_Basin___US_States/FeatureServer/45/query` · passed 3/3 live tests, ~100 ms

Colorado River Lower Basin _ US States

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

### Colorado River Upper Basin US States (BLM Admin State.)

`government.usgis_blm_admin_stat_top2.get` · `GET /services/Colorado_River_Upper_Basin___US_States/FeatureServer/73/query` · passed 3/3 live tests, ~88 ms

Colorado River Upper Basin _ US States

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

### Colorado River Basin Lower Basin WRAFinal (BLM Admin State.)

`government.usgis_blm_admin_stat_top3.get` · `GET /services/Colorado_River_Basin_Lower_Basin_WRAFinal/FeatureServer/12/query` · passed 3/3 live tests, ~89 ms

Colorado_River_Basin_Lower_Basin_WRAFinal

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

`government.usgis_blm_admin_stat_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

Get rows from any data layer published by BLM Admin State.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Colorado_River_Lower_Basin___US_States"` |
| `layer` | yes | integer | `45` |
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
    "service": "Colorado_River_Lower_Basin___US_States",
    "layer": 45,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

