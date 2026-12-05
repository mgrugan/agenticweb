# Data obtained from Pierce County Auditor office.

Public records and map data published by Data obtained from Pierce County Auditor office. in the United States: ElemPlan171213, Elem boundaries, JuniorHighBoundaries.

- **Category:** government
- **Website:** https://services1.arcgis.com/1bVJI0le4rUPSVhl/arcgis/rest/services
- **API:** https://services1.arcgis.com/1bVJI0le4rUPSVhl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Data obtained from Pierce County Audi…

`government.usgis_data_obtained_services.list` · `GET /services` · passed 3/3 live tests, ~129 ms

List the map data services published by Data obtained from Pierce County Auditor office.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_data_obtained_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ElemPlan171213 (Data obtained from Pierce County Auditor office.)

`government.usgis_data_obtained_top1.get` · `GET /services/ElemPlan171213/FeatureServer/0/query` · passed 3/3 live tests, ~123 ms

Conceptual elementary boundary plan presented at the Dec 13, 2017 BRC meeting.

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
  "action": "government.usgis_data_obtained_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Elem boundaries (Data obtained from Pierce County Auditor office.)

`government.usgis_data_obtained_top2.get` · `GET /services/Elem_boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

Elementary attendance areas for the Puyallup School District.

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
  "action": "government.usgis_data_obtained_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### JuniorHighBoundaries (Data obtained from Pierce County Auditor office.)

`government.usgis_data_obtained_top3.get` · `GET /services/JH_Boundaries2019_20/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

Attendance areas for the seven junior high schools in the Puyallup Schools District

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
  "action": "government.usgis_data_obtained_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Data obtained from Pierce County Au…

`government.usgis_data_obtained_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~79 ms

Get rows from any data layer published by Data obtained from Pierce County Auditor office.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ElemPlan171213"` |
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
  "action": "government.usgis_data_obtained_rows.get",
  "inputs": {
    "service": "ElemPlan171213",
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

