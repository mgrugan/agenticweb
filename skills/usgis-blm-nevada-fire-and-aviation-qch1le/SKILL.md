# BLM Nevada - Fire and Aviation

Public records and map data published by BLM Nevada - Fire and Aviation in the United States: 14 WFL1, USFWS Endangered Species Active Habitat Report WFL1, SanFran.

- **Category:** government
- **Website:** https://services3.arcgis.com/QCH1Le0vwRIyplqB/arcgis/rest/services
- **API:** https://services3.arcgis.com/QCH1Le0vwRIyplqB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by BLM Nevada - Fire and Aviation

`government.usgis_blm_nevada_fir_services.list` · `GET /services` · passed 3/3 live tests, ~3717 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_blm_nevada_fir_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 14 WFL1 (BLM Nevada - Fire and Aviation)

`government.usgis_blm_nevada_fir_top1.get` · `GET /services/14_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

df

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
  "action": "government.usgis_blm_nevada_fir_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### USFWS Endangered Species Active Habitat Report WFL1 (BLM Nevada - Fire and Av…

`government.usgis_blm_nevada_fir_top2.get` · `GET /services/USFWS_Endangered_Species_Active_Habitat_Report_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~85 ms

USFWS Endangered Species Active Habitat Report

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
  "action": "government.usgis_blm_nevada_fir_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SanFran (BLM Nevada - Fire and Aviation)

`government.usgis_blm_nevada_fir_top3.get` · `GET /services/SanFran/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

Local Morans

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
  "action": "government.usgis_blm_nevada_fir_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by BLM Nevada - Fire and Aviation

`government.usgis_blm_nevada_fir_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"14_WFL1"` |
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
  "action": "government.usgis_blm_nevada_fir_rows.get",
  "inputs": {
    "service": "14_WFL1",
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

