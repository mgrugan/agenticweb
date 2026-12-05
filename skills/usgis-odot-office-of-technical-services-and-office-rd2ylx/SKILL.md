# ODOT Office of Technical Services and Office of Data Governance

Public records and map data published by ODOT Office of Technical Services and Office of Data Governance in the United States: MassDOT Statewide Exits, I45 v11, TN County Parcel Map.

- **Category:** government
- **Website:** https://services.arcgis.com/rD2ylXRs80UroD90/arcgis/rest/services
- **API:** https://services.arcgis.com/rD2ylXRs80UroD90/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### MassDOT Statewide Exits (ODOT Office of Technical Services and Office of Data…

`government.usgis_odot_office_of_top1.get` · `GET /services/MassDOT_Statewide_Exits_View_Layer/FeatureServer/0/query` · passed 3/3 live tests, ~147 ms

All exits adjusted per ramp and gore designations.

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
  "action": "government.usgis_odot_office_of_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### I45 v11 (ODOT Office of Technical Services and Office of Data Governance)

`government.usgis_odot_office_of_top2.get` · `GET /services/I45_v11/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

IH45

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
  "action": "government.usgis_odot_office_of_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TN County Parcel Map (ODOT Office of Technical Services and Office of Data Go…

`government.usgis_odot_office_of_top3.get` · `GET /services/TN_County_Parcel_Map/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

TN County Parcel Map, published by ODOT Office of Technical Services and Office of Data Governance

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
  "action": "government.usgis_odot_office_of_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by ODOT Office of Technical Services a…

`government.usgis_odot_office_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~101 ms

Get rows from any data layer published by ODOT Office of Technical Services and Office of Data Governance

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MassDOT_Statewide_Exits_View_Layer"` |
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
  "action": "government.usgis_odot_office_of_rows.get",
  "inputs": {
    "service": "MassDOT_Statewide_Exits_View_Layer",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services`: failed live test: response exceeds 1000000 bytes

