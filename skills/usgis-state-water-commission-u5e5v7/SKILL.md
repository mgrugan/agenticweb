# State Water Commission

Public records and map data published by State Water Commission in the United States: Woodbury 2023 Construction Pipeline Story Maps, LCBaseWebMap WFL1, Meade Hawthorne Floodplain Comparison.

- **Category:** government
- **Website:** https://services.arcgis.com/U5e5v7pUT7BNl3dr/arcgis/rest/services
- **API:** https://services.arcgis.com/U5e5v7pUT7BNl3dr/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by State Water Commission

`government.usgis_state_water_co_services.list` · `GET /services` · passed 3/3 live tests, ~792 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_state_water_co_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Woodbury 2023 Construction Pipeline Story Maps (State Water Commission)

`government.usgis_state_water_co_top1.get` · `GET /services/Woodbury_2023_Construction_Pipeline_Story_Maps/FeatureServer/0/query` · passed 3/3 live tests, ~133 ms

Woodbury 2023 Construction Pipeline Story Maps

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
  "action": "government.usgis_state_water_co_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LCBaseWebMap WFL1 (State Water Commission)

`government.usgis_state_water_co_top2.get` · `GET /services/LCBaseWebMap_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

LCBaseWebMap WFL1, published by State Water Commission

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
  "action": "government.usgis_state_water_co_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Meade Hawthorne Floodplain Comparison (State Water Commission)

`government.usgis_state_water_co_top3.get` · `GET /services/Meade_Hawthorne_Floodplain_Comparison/FeatureServer/0/query` · passed 3/3 live tests, ~144 ms

Meade Hawthorne Floodplain Comparison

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
  "action": "government.usgis_state_water_co_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by State Water Commission

`government.usgis_state_water_co_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~58 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Woodbury_2023_Construction_Pipeline_Story_Maps"` |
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
  "action": "government.usgis_state_water_co_rows.get",
  "inputs": {
    "service": "Woodbury_2023_Construction_Pipeline_Story_Maps",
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

