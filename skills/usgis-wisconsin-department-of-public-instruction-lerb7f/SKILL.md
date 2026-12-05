# Wisconsin Department of Public Instruction

Public records and map data published by Wisconsin Department of Public Instruction in the United States: Wisconsin RPCs, TAPHO Study Transportation Options WFL1, MPO Region Map.

- **Category:** government
- **Website:** https://services6.arcgis.com/LERb7fGqsOTCtM9z/arcgis/rest/services
- **API:** https://services6.arcgis.com/LERb7fGqsOTCtM9z/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Wisconsin Department of Public Instru…

`government.usgis_wisconsin_depa_services.list` · `GET /services` · passed 3/3 live tests, ~261 ms

List the map data services published by Wisconsin Department of Public Instruction

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wisconsin_depa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Wisconsin RPCs (Wisconsin Department of Public Instruction)

`government.usgis_wisconsin_depa_top1.get` · `GET /services/Wisconsin_RPCs/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

Wisconsin Counties by RPC region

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
  "action": "government.usgis_wisconsin_depa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TAPHO Study Transportation Options WFL1 (Wisconsin Department of Public Instr…

`government.usgis_wisconsin_depa_top2.get` · `GET /services/TAPHO_Study___Transportation_Options_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~87 ms

TAPHO Study Transportation Options WFL1, published by Wisconsin Department of Public Instruction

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
  "action": "government.usgis_wisconsin_depa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MPO Region Map (Wisconsin Department of Public Instruction)

`government.usgis_wisconsin_depa_top3.get` · `GET /services/MPO_Region_Map/FeatureServer/0/query` · passed 3/3 live tests, ~86 ms

An overview of the Sheboygan Metropolitan Planning Area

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
  "action": "government.usgis_wisconsin_depa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Wisconsin Department of Public Inst…

`government.usgis_wisconsin_depa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

Get rows from any data layer published by Wisconsin Department of Public Instruction

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Wisconsin_RPCs"` |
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
  "action": "government.usgis_wisconsin_depa_rows.get",
  "inputs": {
    "service": "Wisconsin_RPCs",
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

