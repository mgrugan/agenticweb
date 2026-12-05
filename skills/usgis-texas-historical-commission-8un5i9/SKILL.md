# Texas Historical Commission

Public records and map data published by Texas Historical Commission in the United States: 22 213 Pasco County FL Orange Belt Trail Study WFL1, SRT for AGOL WFL1, ARFMP Dashboard WFL1.

- **Category:** government
- **Website:** https://services2.arcgis.com/8uN5i97bMkq2Mzrt/arcgis/rest/services
- **API:** https://services2.arcgis.com/8uN5i97bMkq2Mzrt/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Texas Historical Commission

`government.usgis_texas_historic_services.list` · `GET /services` · passed 3/3 live tests, ~2985 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_texas_historic_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 22 213 Pasco County FL Orange Belt Trail Study WFL1 (Texas Historical Commiss…

`government.usgis_texas_historic_top1.get` · `GET /services/22_213_Pasco_County_FL_Orange_Belt_Trail_Study_WFL1/FeatureServer/3/query` · passed 3/3 live tests, ~160 ms

Map for the OBT trail Study in Pasco County FL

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
  "action": "government.usgis_texas_historic_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SRT for AGOL WFL1 (Texas Historical Commission)

`government.usgis_texas_historic_top2.get` · `GET /services/SRT_for_AGOL_WFL1/FeatureServer/119/query` · passed 3/3 live tests, ~125 ms

SRT for AGOL WFL1, published by Texas Historical Commission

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
  "action": "government.usgis_texas_historic_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ARFMP Dashboard WFL1 (Texas Historical Commission)

`government.usgis_texas_historic_top3.get` · `GET /services/ARFMP_Dashboard_WFL1/FeatureServer/2/query` · passed 3/3 live tests, ~115 ms

Webmap for ARC Freight Plan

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
  "action": "government.usgis_texas_historic_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Texas Historical Commission

`government.usgis_texas_historic_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~136 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"22_213_Pasco_County_FL_Orange_Belt_Trail_Study_WFL1"` |
| `layer` | yes | integer | `3` |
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
  "action": "government.usgis_texas_historic_rows.get",
  "inputs": {
    "service": "22_213_Pasco_County_FL_Orange_Belt_Trail_Study_WFL1",
    "layer": 3,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

