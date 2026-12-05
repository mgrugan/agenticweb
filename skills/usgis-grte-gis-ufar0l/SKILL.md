# GRTE GIS

Public records and map data published by GRTE GIS in the United States: NewMexico DPS CAD2 WFL1, LSP 062025 WFL1, LSP 61724 WFL1.

- **Category:** government
- **Website:** https://services7.arcgis.com/uFAr0LUPy14bDaLg/arcgis/rest/services
- **API:** https://services7.arcgis.com/uFAr0LUPy14bDaLg/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by GRTE GIS

`government.usgis_grte_gis_ufar0_services.list` · `GET /services` · passed 3/3 live tests, ~1374 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_grte_gis_ufar0_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NewMexico DPS CAD2 WFL1 (GRTE GIS)

`government.usgis_grte_gis_ufar0_top1.get` · `GET /services/NewMexico_DPS_CAD2_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

NM DPS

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
  "action": "government.usgis_grte_gis_ufar0_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LSP 062025 WFL1 (GRTE GIS)

`government.usgis_grte_gis_ufar0_top2.get` · `GET /services/LSP_062025_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

LSP 062025 WFL1, published by GRTE GIS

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
  "action": "government.usgis_grte_gis_ufar0_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LSP 61724 WFL1 (GRTE GIS)

`government.usgis_grte_gis_ufar0_top3.get` · `GET /services/LSP_61724_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

LSP 61724 WFL1, published by GRTE GIS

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
  "action": "government.usgis_grte_gis_ufar0_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by GRTE GIS

`government.usgis_grte_gis_ufar0_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~55 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NewMexico_DPS_CAD2_WFL1"` |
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
  "action": "government.usgis_grte_gis_ufar0_rows.get",
  "inputs": {
    "service": "NewMexico_DPS_CAD2_WFL1",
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

