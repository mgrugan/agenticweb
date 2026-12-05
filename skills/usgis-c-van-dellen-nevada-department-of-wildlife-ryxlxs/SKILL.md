# C. Van Dellen - Nevada Department of Wildlife

Public records and map data published by C. Van Dellen - Nevada Department of Wildlife in the United States: NDOW Big Game Distributions, Mason Valley WMA, NDOW Small Game Distributions.

- **Category:** government
- **Website:** https://services.arcgis.com/RyxlXSfFi87rAosq/arcgis/rest/services
- **API:** https://services.arcgis.com/RyxlXSfFi87rAosq/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by C. Van Dellen - Nevada Department of …

`government.usgis_c_van_dellen_n_services.list` · `GET /services` · passed 3/3 live tests, ~1268 ms

List the map data services published by C. Van Dellen - Nevada Department of Wildlife

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_c_van_dellen_n_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NDOW Big Game Distributions (C. Van Dellen - Nevada Department of Wildlife)

`government.usgis_c_van_dellen_n_top1.get` · `GET /services/NDOWBigGameDistributions/FeatureServer/1/query` · passed 3/3 live tests, ~164 ms

Maps depicting the occupied seasonal habitat distributions and movement corridors of Nevada big game species.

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
  "action": "government.usgis_c_van_dellen_n_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Mason Valley WMA (C. Van Dellen - Nevada Department of Wildlife)

`government.usgis_c_van_dellen_n_top2.get` · `GET /services/Mason_Valley_WMA/FeatureServer/0/query` · passed 3/3 live tests, ~162 ms

Web layer of Mason Valley WMA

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
  "action": "government.usgis_c_van_dellen_n_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NDOW Small Game Distributions (C. Van Dellen - Nevada Department of Wildlife)

`government.usgis_c_van_dellen_n_top3.get` · `GET /services/NDOWSmallGameDistributions/FeatureServer/0/query` · passed 3/3 live tests, ~164 ms

Occupied habitat distributions of Nevada small game species.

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
  "action": "government.usgis_c_van_dellen_n_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by C. Van Dellen - Nevada Department o…

`government.usgis_c_van_dellen_n_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~73 ms

Get rows from any data layer published by C. Van Dellen - Nevada Department of Wildlife

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NDOWBigGameDistributions"` |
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
  "action": "government.usgis_c_van_dellen_n_rows.get",
  "inputs": {
    "service": "NDOWBigGameDistributions",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

