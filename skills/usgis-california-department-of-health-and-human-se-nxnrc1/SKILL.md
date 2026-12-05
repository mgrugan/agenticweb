# California Department of Health and Human Services Open Data

Public records and map data published by California Department of Health and Human Services Open Data in the United States: MortgageData WFL1, Food Deserts, 5-Minute Walk from Bus Stops.

- **Category:** government
- **Website:** https://services5.arcgis.com/nXNRC1vdZsFxBgaG/arcgis/rest/services
- **API:** https://services5.arcgis.com/nXNRC1vdZsFxBgaG/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California Department of Health and H…

`government.usgis_california_dep_services.list` · `GET /services` · passed 3/3 live tests, ~625 ms

List the map data services published by California Department of Health and Human Services Open Data

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_california_dep_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MortgageData WFL1 (California Department of Health and Human Services Open Data)

`government.usgis_california_dep_top1.get` · `GET /services/MortgageData_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

mortgage denial and approvals by race SACOG region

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
  "action": "government.usgis_california_dep_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Food Deserts (California Department of Health and Human Services Open Data)

`government.usgis_california_dep_top2.get` · `GET /services/Food_Deserts_According_to_USDA_Definition_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~100 ms

This map contains information about food deserts and food distribution sites in Sacramento county.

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
  "action": "government.usgis_california_dep_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 5-Minute Walk from Bus Stops (California Department of Health and Human Servi…

`government.usgis_california_dep_top3.get` · `GET /services/Five_Minutes_Walk_from_Bus_Stops/FeatureServer/0/query` · passed 3/3 live tests, ~113 ms

This map shows five-minute (1/4 miles) walking distances from bus stops in the Sacramento region.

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
  "action": "government.usgis_california_dep_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by California Department of Health and…

`government.usgis_california_dep_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

Get rows from any data layer published by California Department of Health and Human Services Open Data

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MortgageData_WFL1"` |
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
  "action": "government.usgis_california_dep_rows.get",
  "inputs": {
    "service": "MortgageData_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

