# ODOT Office of Technical Services

Public records and map data published by ODOT Office of Technical Services in the United States: Master Census Tract Inventory, Block Group Demand Metrics, California Priority Population.

- **Category:** government
- **Website:** https://services1.arcgis.com/CEbkk5WeOgep1LWT/arcgis/rest/services
- **API:** https://services1.arcgis.com/CEbkk5WeOgep1LWT/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ODOT Office of Technical Services

`government.usgis_odot_office_of_services.list` · `GET /services` · passed 3/3 live tests, ~341 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_odot_office_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Master Census Tract Inventory (ODOT Office of Technical Services)

`government.usgis_odot_office_of_top1.get` · `GET /services/Master_Census_Tract_Inventory/FeatureServer/0/query` · passed 3/3 live tests, ~143 ms

Master Census Tract Inventory, published by ODOT Office of Technical Services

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
  "action": "government.usgis_odot_office_of_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Block Group Demand Metrics (ODOT Office of Technical Services)

`government.usgis_odot_office_of_top2.get` · `GET /services/Block_Group_Demand_Metrics/FeatureServer/0/query` · passed 3/3 live tests, ~146 ms

Block Group Demand Metrics, published by ODOT Office of Technical Services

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
  "action": "government.usgis_odot_office_of_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### California Priority Population (ODOT Office of Technical Services)

`government.usgis_odot_office_of_top3.get` · `GET /services/California_Priority_Population/FeatureServer/1/query` · passed 3/3 live tests, ~152 ms

California Priority Population, published by ODOT Office of Technical Services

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
  "action": "government.usgis_odot_office_of_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by ODOT Office of Technical Services

`government.usgis_odot_office_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~111 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Master_Census_Tract_Inventory"` |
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
  "action": "government.usgis_odot_office_of_rows.get",
  "inputs": {
    "service": "Master_Census_Tract_Inventory",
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

