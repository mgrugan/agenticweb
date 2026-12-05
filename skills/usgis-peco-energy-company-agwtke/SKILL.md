# PECO Energy Company

Public records and map data published by PECO Energy Company in the United States: PECO PECO Energy Gas Potential WebLayer, PECO PECO Energy Natural Gas Potential (Aggregate 300), PECO PECO Energy Natural Gas Potential (Aggregate 600).

- **Category:** government
- **Website:** https://services3.arcgis.com/agWTKEK7X5K1Bx7o/arcgis/rest/services
- **API:** https://services3.arcgis.com/agWTKEK7X5K1Bx7o/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by PECO Energy Company

`government.usgis_peco_energy_co_services.list` · `GET /services` · passed 3/3 live tests, ~139 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_peco_energy_co_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PECO PECO Energy Gas Potential WebLayer (PECO Energy Company)

`government.usgis_peco_energy_co_top1.get` · `GET /services/parcels/FeatureServer/0/query` · passed 3/3 live tests, ~71 ms

Natural gas potential.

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
  "action": "government.usgis_peco_energy_co_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PECO PECO Energy Natural Gas Potential (Aggregate 300) (PECO Energy Company)

`government.usgis_peco_energy_co_top2.get` · `GET /services/hex300/FeatureServer/0/query` · passed 3/3 live tests, ~59 ms

Natural gas potential.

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
  "action": "government.usgis_peco_energy_co_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PECO PECO Energy Natural Gas Potential (Aggregate 600) (PECO Energy Company)

`government.usgis_peco_energy_co_top3.get` · `GET /services/hex600/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

Natural gas potential.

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
  "action": "government.usgis_peco_energy_co_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by PECO Energy Company

`government.usgis_peco_energy_co_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"parcels"` |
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
  "action": "government.usgis_peco_energy_co_rows.get",
  "inputs": {
    "service": "parcels",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

