# Dawsonville City Government

Public records and map data published by Dawsonville City Government in the United States: Energov Layers, Dawsonville City Parcels, Precincts.

- **Category:** government
- **Website:** https://services7.arcgis.com/Ptz860OPLeIY55cX/arcgis/rest/services
- **API:** https://services7.arcgis.com/Ptz860OPLeIY55cX/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Dawsonville City Government

`government.usgis_dawsonville_ci_services.list` · `GET /services` · passed 3/3 live tests, ~358 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dawsonville_ci_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Energov Layers (Dawsonville City Government)

`government.usgis_dawsonville_ci_top1.get` · `GET /services/Energov_Layers_Update2021/FeatureServer/0/query` · passed 3/3 live tests, ~72 ms

Map containing essential layers for Planning and Development Energov operations.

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
  "action": "government.usgis_dawsonville_ci_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Dawsonville City Parcels (Dawsonville City Government)

`government.usgis_dawsonville_ci_top2.get` · `GET /services/DawsonvilleCityParcels/FeatureServer/12/query` · passed 3/3 live tests, ~119 ms

The tax map parcels that are a part of Dawsonville, Georgia as of 09/16/2024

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
  "action": "government.usgis_dawsonville_ci_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Precincts (Dawsonville City Government)

`government.usgis_dawsonville_ci_top3.get` · `GET /services/Precincts/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

Dawson County Precincts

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
  "action": "government.usgis_dawsonville_ci_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Dawsonville City Government

`government.usgis_dawsonville_ci_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Energov_Layers_Update2021"` |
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
  "action": "government.usgis_dawsonville_ci_rows.get",
  "inputs": {
    "service": "Energov_Layers_Update2021",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

