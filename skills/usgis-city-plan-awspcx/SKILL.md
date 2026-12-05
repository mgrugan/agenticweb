# City Plan

Public records and map data published by City Plan in the United States: CT Transit New Haven Bus Routes, CT Transit New Haven Bus Stops, TestingLocations ViewOnly.

- **Category:** government
- **Website:** https://services6.arcgis.com/AWSPcxcHO7OnZlnu/arcgis/rest/services
- **API:** https://services6.arcgis.com/AWSPcxcHO7OnZlnu/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City Plan

`government.usgis_city_plan_awsp_services.list` · `GET /services` · passed 3/3 live tests, ~245 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_plan_awsp_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CT Transit New Haven Bus Routes (City Plan)

`government.usgis_city_plan_awsp_top1.get` · `GET /services/CT_Transit_New_Haven_Bus_Routes/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

CT Transit New Haven Bus Routes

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
  "action": "government.usgis_city_plan_awsp_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CT Transit New Haven Bus Stops (City Plan)

`government.usgis_city_plan_awsp_top2.get` · `GET /services/CT_Transit_New_Haven_Bus_Stops/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

CT Transit New Haven Bus Stops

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
  "action": "government.usgis_city_plan_awsp_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TestingLocations ViewOnly (City Plan)

`government.usgis_city_plan_awsp_top3.get` · `GET /services/TestingLocations_ViewOnly/FeatureServer/0/query` · passed 3/3 live tests, ~124 ms

A feature layer used to store COVID-19 testing locations.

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
  "action": "government.usgis_city_plan_awsp_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City Plan

`government.usgis_city_plan_awsp_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~65 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CT_Transit_New_Haven_Bus_Routes"` |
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
  "action": "government.usgis_city_plan_awsp_rows.get",
  "inputs": {
    "service": "CT_Transit_New_Haven_Bus_Routes",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

