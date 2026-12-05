# Arizona State Land Department

Public records and map data published by Arizona State Land Department in the United States: Luke AFB Auxiliary Field, PLSSFirstDivision, Luke Air Force Base.

- **Category:** government
- **Website:** https://services1.arcgis.com/sixrqw8b8BHDvWq2/arcgis/rest/services
- **API:** https://services1.arcgis.com/sixrqw8b8BHDvWq2/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Arizona State Land Department

`government.usgis_arizona_state_services.list` · `GET /services` · passed 3/3 live tests, ~180 ms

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

### Luke AFB Auxiliary Field (Arizona State Land Department)

`government.usgis_arizona_state_top1.get` · `GET /services/Luke_AFB_Auxiliary_Field/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

Boundary information for Luke AFB Auxiliary Air Field including noise contours, APZ, and Territory Box. Data provided by Arizona State Land Department.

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

### PLSSFirstDivision (Arizona State Land Department)

`government.usgis_arizona_state_top2.get` · `GET /services/PLSSFirstDivision/FeatureServer/0/query` · passed 3/3 live tests, ~93 ms

Public Land Survey System (PLSS) first division (sections) for the City of Buckeye, Arizona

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

### Luke Air Force Base (Arizona State Land Department)

`government.usgis_arizona_state_top3.get` · `GET /services/Luke_Air_Force_Base/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

Boundary information for Luke AFB Air Field including noise contours, APZ, and Territory Box. Data provided by Arizona State Land Department.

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

`government.usgis_arizona_state_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~98 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Luke_AFB_Auxiliary_Field"` |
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
    "service": "Luke_AFB_Auxiliary_Field",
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

