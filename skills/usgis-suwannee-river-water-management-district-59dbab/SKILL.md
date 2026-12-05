# Suwannee River Water Management District

Public records and map data published by Suwannee River Water Management District in the United States: SRWMD Counties, SRWMD - LM Florida Trail, North Florida Regional Water Supply Partnership Boundary.

- **Category:** government
- **Website:** https://services1.arcgis.com/59dBAbzYnRk8johU/arcgis/rest/services
- **API:** https://services1.arcgis.com/59dBAbzYnRk8johU/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Suwannee River Water Management District

`government.usgis_suwannee_river_services.list` · `GET /services` · passed 3/3 live tests, ~166 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_suwannee_river_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SRWMD Counties (Suwannee River Water Management District)

`government.usgis_suwannee_river_top1.get` · `GET /services/SRWMD_Counties/FeatureServer/0/query` · passed 3/3 live tests, ~691 ms

This is the county layer to replace because of the missing Gilchrist polygon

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
  "action": "government.usgis_suwannee_river_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SRWMD - LM Florida Trail (Suwannee River Water Management District)

`government.usgis_suwannee_river_top2.get` · `GET /services/LM_Trail_Florida_Trail/FeatureServer/0/query` · passed 3/3 live tests, ~161 ms

Florida Trail across the State. This layer is being maintained to manage and display the Florida National Scenic Trial.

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
  "action": "government.usgis_suwannee_river_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### North Florida Regional Water Supply Partnership Boundary (Suwannee River Wate…

`government.usgis_suwannee_river_top3.get` · `GET /services/SRWMD_NFSEG_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

Map boundary of the North Florida Regional Water Supply Partnership involved in the North Florida Water Initiative Includes 14 counties Columbia, Baker, Bradford, Hamilton, Alachua, Union, Putnam, St. Johns, Clay, Duval, Nassau, Suwannee, Flagler and Gichrist.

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
  "action": "government.usgis_suwannee_river_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Suwannee River Water Management Dis…

`government.usgis_suwannee_river_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~57 ms

Get rows from any data layer published by Suwannee River Water Management District

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SRWMD_Counties"` |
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
  "action": "government.usgis_suwannee_river_rows.get",
  "inputs": {
    "service": "SRWMD_Counties",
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

