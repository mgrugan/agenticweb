# National Weather Service

Public records and map data published by National Weather Service in the United States: NJ Inland Design Flood Elevation, NJ Coastal Inundation Extents, FEMA 1% Annual Chance Flood Analysis for NJ Roads 20260611 - Statewide Aggregation and Web.

- **Category:** government
- **Website:** https://services1.arcgis.com/ze0XBzU1FXj94DJq/arcgis/rest/services
- **API:** https://services1.arcgis.com/ze0XBzU1FXj94DJq/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by National Weather Service

`government.usgis_national_weath_services.list` · `GET /services` · passed 3/3 live tests, ~3092 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_national_weath_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NJ Inland Design Flood Elevation (National Weather Service)

`government.usgis_national_weath_top1.get` · `GET /services/NJ_FEMA_FP3_4_9_2024/FeatureServer/0/query` · passed 3/3 live tests, ~115 ms

Created by Rutgers University, this dataset estimates the extent of an additional three feet of flooding on top of the current FEMA 1% Chance Annual Flood for New Jersey. It was created to support planning activities in accordance with the New Jersey Department of Environmental Protection's Inland F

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
  "action": "government.usgis_national_weath_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NJ Coastal Inundation Extents (National Weather Service)

`government.usgis_national_weath_top2.get` · `GET /services/RU_NJ_CIE_Full/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

Created by Rutgers University, this dataset was produced using ArcGIS Pro 3.1.2 to estimate the extent of flooding that may result from coastal inundation in New Jersey.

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
  "action": "government.usgis_national_weath_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by National Weather Service

`government.usgis_national_weath_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~57 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NJ_FEMA_FP3_4_9_2024"` |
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
  "action": "government.usgis_national_weath_rows.get",
  "inputs": {
    "service": "NJ_FEMA_FP3_4_9_2024",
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

## Not used

- `/services/RU_Cnty_Roads_FEMA_1pct_IA_NJ_gdb/FeatureServer/0/query`: failed live test: site returned an error

