# New Mexico Bureau of Geology & Mineral Resources

Public records and map data published by New Mexico Bureau of Geology & Mineral Resources in the United States: SMCB TronoxGSA, DOEDOE MultipartToSinglepart, SWB Enforcement Area Dissolve.

- **Category:** government
- **Website:** https://services8.arcgis.com/sqciGhV7WvGQn4ky/arcgis/rest/services
- **API:** https://services8.arcgis.com/sqciGhV7WvGQn4ky/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by New Mexico Bureau of Geology & Minera…

`government.usgis_new_mexico_bur_services.list` · `GET /services` · passed 3/3 live tests, ~204 ms

List the map data services published by New Mexico Bureau of Geology & Mineral Resources

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_new_mexico_bur_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SMCB TronoxGSA (New Mexico Bureau of Geology & Mineral Resources)

`government.usgis_new_mexico_bur_top1.get` · `GET /services/SMCB_TronoxGSA/FeatureServer/0/query` · passed 3/3 live tests, ~162 ms

Boundaries of the Tronox GSA East, West and Central study areas. Cibola and McKinley Counties, NM.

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
  "action": "government.usgis_new_mexico_bur_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DOEDOE MultipartToSinglepart (New Mexico Bureau of Geology & Mineral Resources)

`government.usgis_new_mexico_bur_top2.get` · `GET /services/DOEDOE_MultipartToSinglepart/FeatureServer/0/query` · passed 3/3 live tests, ~280 ms

BLM Surface Management Agency layer selected for DOE and DOD. Name field added for lablels.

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
  "action": "government.usgis_new_mexico_bur_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SWB Enforcement Area Dissolve (New Mexico Bureau of Geology & Mineral Resources)

`government.usgis_new_mexico_bur_top3.get` · `GET /services/SWB_Enforcement_Area_Dissolve/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

Enforcement Areas without county boundaries - dissolved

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
  "action": "government.usgis_new_mexico_bur_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by New Mexico Bureau of Geology & Mine…

`government.usgis_new_mexico_bur_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

Get rows from any data layer published by New Mexico Bureau of Geology & Mineral Resources

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SMCB_TronoxGSA"` |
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
  "action": "government.usgis_new_mexico_bur_rows.get",
  "inputs": {
    "service": "SMCB_TronoxGSA",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

