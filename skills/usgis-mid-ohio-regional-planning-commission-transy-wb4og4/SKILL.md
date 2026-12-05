# Mid-Ohio Regional Planning Commission TranSystems Corporation of Ohio

Public records and map data published by Mid-Ohio Regional Planning Commission TranSystems Corporation of Ohio in the United States: Tracking Hantavirus 2026, HANTAVIRUS W1, Covid-19 Forecast Feature Layer.

- **Category:** government
- **Website:** https://services1.arcgis.com/wb4Og4gH5mvzQAIV/arcgis/rest/services
- **API:** https://services1.arcgis.com/wb4Og4gH5mvzQAIV/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Mid-Ohio Regional Planning Commission…

`government.usgis_mid_ohio_regio_services.list` · `GET /services` · passed 3/3 live tests, ~416 ms

List the map data services published by Mid-Ohio Regional Planning Commission TranSystems Corporation of Ohio

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mid_ohio_regio_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tracking Hantavirus 2026 (Mid-Ohio Regional Planning Commission TranSystems C…

`government.usgis_mid_ohio_regio_top1.get` · `GET /services/Tracking_Hantavirus_2026/FeatureServer/1/query` · passed 3/3 live tests, ~89 ms

Case tracking of Hantavirus Outbreak from MV Hondius Cruse Liner, May 2026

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
  "action": "government.usgis_mid_ohio_regio_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HANTAVIRUS W1 (Mid-Ohio Regional Planning Commission TranSystems Corporation …

`government.usgis_mid_ohio_regio_top2.get` · `GET /services/HANTAVIRUS_W1/FeatureServer/0/query` · passed 3/3 live tests, ~133 ms

Tentative tracking of the Hantavirus spread. Includes confirmed deaths, cases and suspected cases. Confirmed cases are classified by reports from state and health agencies regarding positive test results. Suspected cases include actively monitored people who are either symptomatic or connected to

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
  "action": "government.usgis_mid_ohio_regio_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Covid-19 Forecast Feature Layer (Mid-Ohio Regional Planning Commission TranSy…

`government.usgis_mid_ohio_regio_top3.get` · `GET /services/weekly_update/FeatureServer/0/query` · passed 3/3 live tests, ~118 ms

COVID-19 Forecast Feature Layer This layer is the result of ongoing work from the GISAG University of Toledo Spatially Integrated Social Science (SISS) Team, which centers on investigating the transmission and spread of the novel Coronavirus disease 2019 (COVID-19, SARS-CoV-2) in the contiguous Unit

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
  "action": "government.usgis_mid_ohio_regio_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Mid-Ohio Regional Planning Commissi…

`government.usgis_mid_ohio_regio_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~96 ms

Get rows from any data layer published by Mid-Ohio Regional Planning Commission TranSystems Corporation of Ohio

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Tracking_Hantavirus_2026"` |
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
  "action": "government.usgis_mid_ohio_regio_rows.get",
  "inputs": {
    "service": "Tracking_Hantavirus_2026",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

