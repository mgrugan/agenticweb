# U.S. EPA Office of Land and Emergency Management

Public records and map data published by U.S. EPA Office of Land and Emergency Management in the United States: MWBP Datalayers, Westside Lead Proposed Sampling Locations WFL1, Missouri Inventory of Mine Occurrences.

- **Category:** government
- **Website:** https://services3.arcgis.com/g6eV2CrSSwCZj8Mc/arcgis/rest/services
- **API:** https://services3.arcgis.com/g6eV2CrSSwCZj8Mc/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. EPA Office of Land and Emergency…

`government.usgis_u_s_epa_office_services.list` · `GET /services` · passed 3/3 live tests, ~313 ms

List the map data services published by U.S. EPA Office of Land and Emergency Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_epa_office_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MWBP Datalayers (U.S. EPA Office of Land and Emergency Management)

`government.usgis_u_s_epa_office_top1.get` · `GET /services/MWBP_Datalayers/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

MWBP Datalayers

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
  "action": "government.usgis_u_s_epa_office_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Westside Lead Proposed Sampling Locations WFL1 (U.S. EPA Office of Land and E…

`government.usgis_u_s_epa_office_top2.get` · `GET /services/Westside_Lead_Proposed_Sampling_Locations_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~74 ms

Westside Lead Proposed Sampling Locations WFL1, published by U.S. EPA Office of Land and Emergency Management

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
  "action": "government.usgis_u_s_epa_office_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Missouri Inventory of Mine Occurrences (U.S. EPA Office of Land and Emergency…

`government.usgis_u_s_epa_office_top3.get` · `GET /services/Missouri_Inventory_of_Mine_Occurrences/FeatureServer/0/query` · passed 3/3 live tests, ~74 ms

2019 Inventory of Mine Occurrences. Sourced from: https://data-msdis.opendata.arcgis.com/datasets/MSDIS::mo-2019-inventory-of-mine-occurrences-and-prospects/explore?filters=eyJDT1VOVFkiOlsiTmV3dG9uIiwiTWNEb25hbGQiLCJCYXJyeSIsIkphc3BlciIsIkxhd3JlbmNlIl19&location=37.026650%2C-94.018828%2C9.65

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
  "action": "government.usgis_u_s_epa_office_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. EPA Office of Land and Emergen…

`government.usgis_u_s_epa_office_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

Get rows from any data layer published by U.S. EPA Office of Land and Emergency Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MWBP_Datalayers"` |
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
  "action": "government.usgis_u_s_epa_office_rows.get",
  "inputs": {
    "service": "MWBP_Datalayers",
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

