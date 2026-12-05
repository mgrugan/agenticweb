# Colorado Parks and Wildlife

Public records and map data published by Colorado Parks and Wildlife in the United States: Lutsen Mountains Spatial Data, MDP Proposed Data 241126, Bridger Bowl Existing 2024 WFL1.

- **Category:** government
- **Website:** https://services8.arcgis.com/YKIZLV97YLZN6bol/arcgis/rest/services
- **API:** https://services8.arcgis.com/YKIZLV97YLZN6bol/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Colorado Parks and Wildlife

`government.usgis_colorado_parks_services.list` · `GET /services` · passed 3/3 live tests, ~968 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_colorado_parks_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Lutsen Mountains Spatial Data (Colorado Parks and Wildlife)

`government.usgis_colorado_parks_top1.get` · `GET /services/20191219_Proposed_Action_Figure/FeatureServer/1/query` · passed 3/3 live tests, ~144 ms

Lutsen EIS Data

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
  "action": "government.usgis_colorado_parks_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MDP Proposed Data 241126 (Colorado Parks and Wildlife)

`government.usgis_colorado_parks_top2.get` · `GET /services/MDP_Proposed_Data_241126/FeatureServer/1/query` · passed 3/3 live tests, ~169 ms

MDP Proposed Data 241126, published by Colorado Parks and Wildlife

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
  "action": "government.usgis_colorado_parks_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Bridger Bowl Existing 2024 WFL1 (Colorado Parks and Wildlife)

`government.usgis_colorado_parks_top3.get` · `GET /services/Bridger_Bowl_Existing_2024_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

Bridger Bowl Existing 2024 WFL1, published by Colorado Parks and Wildlife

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
  "action": "government.usgis_colorado_parks_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Colorado Parks and Wildlife

`government.usgis_colorado_parks_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"20191219_Proposed_Action_Figure"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_colorado_parks_rows.get",
  "inputs": {
    "service": "20191219_Proposed_Action_Figure",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

