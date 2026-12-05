# DelDOT Statewide & Regional Planning

Public records and map data published by DelDOT Statewide & Regional Planning in the United States: Equity Focus Areas 2022, USDOT Disadvantaged Census Tracts, SR9 Segments.

- **Category:** government
- **Website:** https://services1.arcgis.com/bQ68YUVG6MKPIQ8f/arcgis/rest/services
- **API:** https://services1.arcgis.com/bQ68YUVG6MKPIQ8f/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by DelDOT Statewide & Regional Planning

`government.usgis_deldot_statewi_services.list` · `GET /services` · passed 3/3 live tests, ~419 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_deldot_statewi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Equity Focus Areas 2022 (DelDOT Statewide & Regional Planning)

`government.usgis_deldot_statewi_top1.get` · `GET /services/Equity_Focus_Areas/FeatureServer/11/query` · passed 3/3 live tests, ~154 ms

Equity Focus Areas Final Dataset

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
  "action": "government.usgis_deldot_statewi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### USDOT Disadvantaged Census Tracts (DelDOT Statewide & Regional Planning)

`government.usgis_deldot_statewi_top2.get` · `GET /services/DE_DisadvantagedCensusTracts/FeatureServer/0/query` · passed 3/3 live tests, ~141 ms

Source USDOT:https://usdot.maps.arcgis.com/apps/dashboards/d6f90dfcc8b44525b04c7ce748a3674a Exported shapefile to pro and published Version 1 April 13 2022 Layer has been updated August 4 2022 with version 2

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
  "action": "government.usgis_deldot_statewi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SR9 Segments (DelDOT Statewide & Regional Planning)

`government.usgis_deldot_statewi_top3.get` · `GET /services/SR9_Segments/FeatureServer/23/query` · passed 3/3 live tests, ~234 ms

SR 9 was divided into 20 segments based on proximity, commonality and vulnerability to flooding (Phase 1). This allows DelDOT to evaluate each segment individually for cause of flooding, importance to the traveling public, proximity to crucial facilities and potential solutions to mitigate flooding.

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
  "action": "government.usgis_deldot_statewi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by DelDOT Statewide & Regional Planning

`government.usgis_deldot_statewi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~162 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Equity_Focus_Areas"` |
| `layer` | yes | integer | `11` |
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
  "action": "government.usgis_deldot_statewi_rows.get",
  "inputs": {
    "service": "Equity_Focus_Areas",
    "layer": 11,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

