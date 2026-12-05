# ENGINEERING DEPT - GIS DIVISION

Public records and map data published by ENGINEERING DEPT - GIS DIVISION in the United States: ENERGOV PRODUCTION FEATURE MAP, UtilitiesWaterService, COE SANITARY SEWER COLLECTION SYSTEM.

- **Category:** government
- **Website:** https://services7.arcgis.com/z3I4HxFCWafiHSiG/arcgis/rest/services
- **API:** https://services7.arcgis.com/z3I4HxFCWafiHSiG/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ENGINEERING DEPT - GIS DIVISION

`government.usgis_engineering_de_services.list` · `GET /services` · passed 3/3 live tests, ~446 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_engineering_de_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ENERGOV PRODUCTION FEATURE MAP (ENGINEERING DEPT - GIS DIVISION)

`government.usgis_engineering_de_top1.get` · `GET /services/ENERGOV_PRODUCTION_FEATURE_MAP/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

Data for ENERGOV production environment.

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
  "action": "government.usgis_engineering_de_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### UtilitiesWaterService (ENGINEERING DEPT - GIS DIVISION)

`government.usgis_engineering_de_top2.get` · `GET /services/UtilitiesWaterService/FeatureServer/1/query` · passed 3/3 live tests, ~205 ms

City of Edinburg Water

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
  "action": "government.usgis_engineering_de_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### COE SANITARY SEWER COLLECTION SYSTEM (ENGINEERING DEPT - GIS DIVISION)

`government.usgis_engineering_de_top3.get` · `GET /services/COE_SANITARY_SEWER_COLLECTION_SYSTEM/FeatureServer/0/query` · passed 3/3 live tests, ~158 ms

City of Edinburg Sanitary Sewer Collection System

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
  "action": "government.usgis_engineering_de_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by ENGINEERING DEPT - GIS DIVISION

`government.usgis_engineering_de_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ENERGOV_PRODUCTION_FEATURE_MAP"` |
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
  "action": "government.usgis_engineering_de_rows.get",
  "inputs": {
    "service": "ENERGOV_PRODUCTION_FEATURE_MAP",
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

