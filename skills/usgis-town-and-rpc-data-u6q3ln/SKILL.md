# Town and RPC data

Public records and map data published by Town and RPC data in the United States: 50buff5sqmCOR, ENERGYprime3ph, DRAFT RFLU27.

- **Category:** government
- **Website:** https://services1.arcgis.com/u6q3LNruiYmDjGX5/arcgis/rest/services
- **API:** https://services1.arcgis.com/u6q3LNruiYmDjGX5/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town and RPC data

`government.usgis_town_and_rpc_d_services.list` · `GET /services` · passed 3/3 live tests, ~142 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_town_and_rpc_d_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 50buff5sqmCOR (Town and RPC data)

`government.usgis_town_and_rpc_d_top1.get` · `GET /services/50buff5sqmCOR/FeatureServer/0/query` · passed 3/3 live tests, ~778 ms

50' buffer >0.5 sqm CORRIDOR ERAF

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
  "action": "government.usgis_town_and_rpc_d_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ENERGYprime3ph (Town and RPC data)

`government.usgis_town_and_rpc_d_top2.get` · `GET /services/ENERGYprime3ph/FeatureServer/0/query` · passed 3/3 live tests, ~642 ms

Regional Energy Planning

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
  "action": "government.usgis_town_and_rpc_d_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DRAFT RFLU27 (Town and RPC data)

`government.usgis_town_and_rpc_d_top3.get` · `GET /services/RFLU27/FeatureServer/4/query` · passed 3/3 live tests, ~95 ms

DRAFT Regional land use planning polygons with acreage, area, notes, and authority attributes for a Vermont regional coverage.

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
  "action": "government.usgis_town_and_rpc_d_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Town and RPC data

`government.usgis_town_and_rpc_d_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"50buff5sqmCOR"` |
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
  "action": "government.usgis_town_and_rpc_d_rows.get",
  "inputs": {
    "service": "50buff5sqmCOR",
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

