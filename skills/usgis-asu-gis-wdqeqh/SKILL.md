# ASU GIS

Public records and map data published by ASU GIS in the United States: SSEP Interactive Map WFL1, MVP Southgate Interactive Map WFL1, Watauga County, North Carolina Boundary.

- **Category:** government
- **Website:** https://services2.arcgis.com/wdQEqhSQSuYA89VW/arcgis/rest/services
- **API:** https://services2.arcgis.com/wdQEqhSQSuYA89VW/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ASU GIS

`government.usgis_asu_gis_wdqeqh_services.list` · `GET /services` · passed 3/3 live tests, ~3041 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_asu_gis_wdqeqh_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SSEP Interactive Map WFL1 (ASU GIS)

`government.usgis_asu_gis_wdqeqh_top1.get` · `GET /services/SSEP_Interactive_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~222 ms

This map has public water source, public schools, and parcels of land that will be effected by the proposed Natural Gas Pipeline: Southeast Supply Enhancement Project (SSEP) . The pipeline routes are digitized by FracTracker Alliance, 12 March 2024, updated July 2024 from FERC documents.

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
  "action": "government.usgis_asu_gis_wdqeqh_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MVP Southgate Interactive Map WFL1 (ASU GIS)

`government.usgis_asu_gis_wdqeqh_top2.get` · `GET /services/MVP_Southgate_Interactive_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~167 ms

This map has public water source, public schools, and parcels of land that will be effected by the proposed MVP Southgate Project. The pipeline routes are digitized by FracTracker Alliance, 12 March 2024, updated July 2024 from FERC documents.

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
  "action": "government.usgis_asu_gis_wdqeqh_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by ASU GIS

`government.usgis_asu_gis_wdqeqh_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~82 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SSEP_Interactive_Map_WFL1"` |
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
  "action": "government.usgis_asu_gis_wdqeqh_rows.get",
  "inputs": {
    "service": "SSEP_Interactive_Map_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/Watauga_County_Boundary/FeatureServer/0/query`: failed live test: site returned an error

