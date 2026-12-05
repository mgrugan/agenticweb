# USDA Forest Service

Public records and map data published by USDA Forest Service in the United States: National Forests and Grasslands, RMR Rec Projects May 2025 WFL1, RMR Rec Projects WFL1.

- **Category:** government
- **Website:** https://services9.arcgis.com/5rkKDrGuFJxI7V5b/arcgis/rest/services
- **API:** https://services9.arcgis.com/5rkKDrGuFJxI7V5b/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by USDA Forest Service

`government.usgis_usda_forest_se_services.list` · `GET /services` · passed 3/3 live tests, ~426 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_usda_forest_se_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### National Forests and Grasslands (USDA Forest Service)

`government.usgis_usda_forest_se_top1.get` · `GET /services/National_Forests_and_Grasslands/FeatureServer/25/query` · passed 3/3 live tests, ~73 ms

This layer presents National Forests and Grasslands across the United States and its territories in the WGS 1984 Web Mercator (auxiliary sphere) projection.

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
  "action": "government.usgis_usda_forest_se_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### RMR Rec Projects May 2025 WFL1 (USDA Forest Service)

`government.usgis_usda_forest_se_top2.get` · `GET /services/RMR_Rec_Projects___May_2025_WFL1/FeatureServer/46/query` · passed 3/3 live tests, ~76 ms

Recreation projects across the RMR. Last updated May 2025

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
  "action": "government.usgis_usda_forest_se_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### RMR Rec Projects WFL1 (USDA Forest Service)

`government.usgis_usda_forest_se_top3.get` · `GET /services/RMR_Rec_Projects_WFL1/FeatureServer/39/query` · passed 3/3 live tests, ~71 ms

5/28/2025 recreation projects across the RMR.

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
  "action": "government.usgis_usda_forest_se_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by USDA Forest Service

`government.usgis_usda_forest_se_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"National_Forests_and_Grasslands"` |
| `layer` | yes | integer | `25` |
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
  "action": "government.usgis_usda_forest_se_rows.get",
  "inputs": {
    "service": "National_Forests_and_Grasslands",
    "layer": 25,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

