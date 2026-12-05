# Arizona State Land Department

Public records and map data published by Arizona State Land Department in the United States: County Boundary, Coconino County Communities, Coconino County PLSS.

- **Category:** government
- **Website:** https://services1.arcgis.com/Rlvx5g8pKeK13apH/arcgis/rest/services
- **API:** https://services1.arcgis.com/Rlvx5g8pKeK13apH/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Arizona State Land Department

`government.usgis_arizona_state_services.list` · `GET /services` · passed 3/3 live tests, ~355 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arizona_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### County Boundary (Arizona State Land Department)

`government.usgis_arizona_state_top1.get` · `GET /services/County_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

Geographic extent of Coconino County.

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
  "action": "government.usgis_arizona_state_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Coconino County Communities (Arizona State Land Department)

`government.usgis_arizona_state_top2.get` · `GET /services/Coconino_Communities/FeatureServer/0/query` · passed 3/3 live tests, ~61 ms

Community locations and names for Coconino County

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
  "action": "government.usgis_arizona_state_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Coconino County PLSS (Arizona State Land Department)

`government.usgis_arizona_state_top3.get` · `GET /services/Coconino_County_PLSS/FeatureServer/0/query` · passed 3/3 live tests, ~53 ms

Public Land Survey System of Coconino County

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
  "action": "government.usgis_arizona_state_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Arizona State Land Department

`government.usgis_arizona_state_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~80 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"County_Boundary"` |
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
  "action": "government.usgis_arizona_state_rows.get",
  "inputs": {
    "service": "County_Boundary",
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

