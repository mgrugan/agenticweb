# State of Michigan

Public records and map data published by State of Michigan in the United States: Electric Utility Service Areas, Michigan Counties, Natural Gas Utility Service Areas.

- **Category:** government
- **Website:** https://services3.arcgis.com/943LBv9FP414WfDO/arcgis/rest/services
- **API:** https://services3.arcgis.com/943LBv9FP414WfDO/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by State of Michigan

`government.usgis_state_of_michi_services.list` · `GET /services` · passed 3/3 live tests, ~114 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_state_of_michi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Electric Utility Service Areas (State of Michigan)

`government.usgis_state_of_michi_top1.get` · `GET /services/ELECTRIC_UTILITY_SERVICE_AREA_MI_WFL1/FeatureServer/16/query` · passed 3/3 live tests, ~81 ms

The Michigan electric utility service territories.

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
  "action": "government.usgis_state_of_michi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Michigan Counties (State of Michigan)

`government.usgis_state_of_michi_top2.get` · `GET /services/Counties/FeatureServer/1/query` · passed 3/3 live tests, ~81 ms

The Michigan counties boundary layer used in the utility service areas experience builder.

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
  "action": "government.usgis_state_of_michi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Natural Gas Utility Service Areas (State of Michigan)

`government.usgis_state_of_michi_top3.get` · `GET /services/NATURAL_GAS_UTILITY_SERVICE_AREA_MI_WFL1/FeatureServer/27/query` · passed 3/3 live tests, ~79 ms

The Michigan natural gas utility service areas.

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
  "action": "government.usgis_state_of_michi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by State of Michigan

`government.usgis_state_of_michi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~27 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ELECTRIC_UTILITY_SERVICE_AREA_MI_WFL1"` |
| `layer` | yes | integer | `16` |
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
  "action": "government.usgis_state_of_michi_rows.get",
  "inputs": {
    "service": "ELECTRIC_UTILITY_SERVICE_AREA_MI_WFL1",
    "layer": 16,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

