# USDA Forest Service

Public records and map data published by USDA Forest Service in the United States: RoadConditions, r03 ForestOrder, VendorLocations PublicVIEWLayer.

- **Category:** government
- **Website:** https://services1.arcgis.com/gGHDlz6USftL5Pau/arcgis/rest/services
- **API:** https://services1.arcgis.com/gGHDlz6USftL5Pau/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by USDA Forest Service

`government.usgis_usda_forest_se_services.list` · `GET /services` · passed 3/3 live tests, ~3859 ms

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

### RoadConditions (USDA Forest Service)

`government.usgis_usda_forest_se_top1.get` · `GET /services/RoadConditions/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

Roads on the Mt. Baker-Snoqualmie National Forest to help inform the public about current road conditions.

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

### R03 ForestOrder (USDA Forest Service)

`government.usgis_usda_forest_se_top2.get` · `GET /services/r03_ForestOrder/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

Forest Orders for the Southwestern Region United States Forest Service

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

### VendorLocations PublicVIEWLayer (USDA Forest Service)

`government.usgis_usda_forest_se_top3.get` · `GET /services/VendorLocations_PublicVIEWLayer/FeatureServer/2/query` · passed 3/3 live tests, ~72 ms

Recreation Enhancement Act (REA) signed vendor locations - Public View Layer.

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

`government.usgis_usda_forest_se_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"RoadConditions"` |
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
  "action": "government.usgis_usda_forest_se_rows.get",
  "inputs": {
    "service": "RoadConditions",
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

