# Toronto Police Service

Public records and map data published by Toronto Police Service in the United States: NEIGHBOURHOOD 158, NEIGHBOURHOOD APP ASSAULT, NEIGHBOURHOOD APP ROBBERY.

- **Category:** government
- **Website:** https://services.arcgis.com/S9th0jAJ7bqgIRjw/arcgis/rest/services
- **API:** https://services.arcgis.com/S9th0jAJ7bqgIRjw/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Toronto Police Service

`government.usgis_toronto_police_services.list` · `GET /services` · passed 3/3 live tests, ~444 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_toronto_police_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NEIGHBOURHOOD 158 (Toronto Police Service)

`government.usgis_toronto_police_top1.get` · `GET /services/NEIGHBOURHOOD_158/FeatureServer/1/query` · passed 3/3 live tests, ~101 ms

Boundary file for the City of Toronto's 158 neighbourhoods.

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
  "action": "government.usgis_toronto_police_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NEIGHBOURHOOD APP ASSAULT (Toronto Police Service)

`government.usgis_toronto_police_top2.get` · `GET /services/NEIGHBOURHOOD_APP_ASSAULT/FeatureServer/1/query` · passed 3/3 live tests, ~163 ms

Assault for Neighbourhood Crime App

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
  "action": "government.usgis_toronto_police_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NEIGHBOURHOOD APP ROBBERY (Toronto Police Service)

`government.usgis_toronto_police_top3.get` · `GET /services/NEIGHBOURHOOD_APP_ROBBERY/FeatureServer/1/query` · passed 3/3 live tests, ~195 ms

Robbery for Neighbourhood Crime App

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
  "action": "government.usgis_toronto_police_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Toronto Police Service

`government.usgis_toronto_police_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~164 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NEIGHBOURHOOD_158"` |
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
  "action": "government.usgis_toronto_police_rows.get",
  "inputs": {
    "service": "NEIGHBOURHOOD_158",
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

