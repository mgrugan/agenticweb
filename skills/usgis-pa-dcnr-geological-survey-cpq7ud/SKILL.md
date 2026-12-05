# PA DCNR Geological Survey

Public records and map data published by PA DCNR Geological Survey in the United States: PAGWIS Water Wells, Kittatinny Ridge Sentinel Landscape Boundary, StateParks.

- **Category:** government
- **Website:** https://services.arcgis.com/CPq7UDkBXVRqtgLR/arcgis/rest/services
- **API:** https://services.arcgis.com/CPq7UDkBXVRqtgLR/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by PA DCNR Geological Survey

`government.usgis_pa_dcnr_geolog_services.list` · `GET /services` · passed 3/3 live tests, ~497 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_pa_dcnr_geolog_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PAGWIS Water Wells (PA DCNR Geological Survey)

`government.usgis_pa_dcnr_geolog_top1.get` · `GET /services/PAGWISWaterWells/FeatureServer/0/query` · passed 3/3 live tests, ~49 ms

The PAGWIS Water Wells dataset with points representing approximate locations of water wells within Pennsylvania that are recorded in the Pennsylvania Groundwater Information System (PaGWIS) database. In addition to identifying and location information, layer attributes include well use and depth to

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
  "action": "government.usgis_pa_dcnr_geolog_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Kittatinny Ridge Sentinel Landscape Boundary (PA DCNR Geological Survey)

`government.usgis_pa_dcnr_geolog_top2.get` · `GET /services/Kittatinny_Ridge_Sentinel_Landscape_Boundary/FeatureServer/91/query` · passed 3/3 live tests, ~197 ms

This layer shows the Kittatinny Ridge Sentinel Landscape boundary as officially designated.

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
  "action": "government.usgis_pa_dcnr_geolog_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### StateParks (PA DCNR Geological Survey)

`government.usgis_pa_dcnr_geolog_top3.get` · `GET /services/StateParks/FeatureServer/0/query` · passed 3/3 live tests, ~171 ms

StateParks Service for use with SFRMP survey purposes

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
  "action": "government.usgis_pa_dcnr_geolog_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by PA DCNR Geological Survey

`government.usgis_pa_dcnr_geolog_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~52 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PAGWISWaterWells"` |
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
  "action": "government.usgis_pa_dcnr_geolog_rows.get",
  "inputs": {
    "service": "PAGWISWaterWells",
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

