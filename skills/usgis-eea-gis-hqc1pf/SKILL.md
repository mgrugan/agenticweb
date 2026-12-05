# EEA GIS

Public records and map data published by EEA GIS in the United States: CBR Corrected 323 WFL1, Parcel Protection May 11 Labels Fixed WFL1, ValleyDrivingDayStoryMap WFL1.

- **Category:** government
- **Website:** https://services2.arcgis.com/HQc1pFcZLNmWhjxW/arcgis/rest/services
- **API:** https://services2.arcgis.com/HQc1pFcZLNmWhjxW/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by EEA GIS

`government.usgis_eea_gis_hqc1pf_services.list` · `GET /services` · passed 3/3 live tests, ~1110 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_eea_gis_hqc1pf_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CBR Corrected 323 WFL1 (EEA GIS)

`government.usgis_eea_gis_hqc1pf_top1.get` · `GET /services/CBR_Corrected_323_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~201 ms

CBR Corrected 323 WFL1, published by EEA GIS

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
  "action": "government.usgis_eea_gis_hqc1pf_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcel Protection May 11 Labels Fixed WFL1 (EEA GIS)

`government.usgis_eea_gis_hqc1pf_top2.get` · `GET /services/Parcel_Protection_May_11_Labels_Fixed_WFL1/FeatureServer/23/query` · passed 3/3 live tests, ~114 ms

Parcel Protection May 11 Labels Fixed WFL1, published by EEA GIS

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
  "action": "government.usgis_eea_gis_hqc1pf_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ValleyDrivingDayStoryMap WFL1 (EEA GIS)

`government.usgis_eea_gis_hqc1pf_top3.get` · `GET /services/ValleyDrivingDayStoryMap_WFL1/FeatureServer/25/query` · passed 3/3 live tests, ~205 ms

ValleyDrivingDayStoryMap WFL1, published by EEA GIS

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
  "action": "government.usgis_eea_gis_hqc1pf_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by EEA GIS

`government.usgis_eea_gis_hqc1pf_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~41 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CBR_Corrected_323_WFL1"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_eea_gis_hqc1pf_rows.get",
  "inputs": {
    "service": "CBR_Corrected_323_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

