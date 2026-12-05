# Mid-Ohio Regional Planning Commission TranSystems Corporation of Ohio

Public records and map data published by Mid-Ohio Regional Planning Commission TranSystems Corporation of Ohio in the United States: Rio Reimagined v2, E M Study Participation WFL1, PEDESTRIAN Proposed Priority Network Update.

- **Category:** government
- **Website:** https://services2.arcgis.com/S5d6CWOTC6u65yob/arcgis/rest/services
- **API:** https://services2.arcgis.com/S5d6CWOTC6u65yob/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Mid-Ohio Regional Planning Commission…

`government.usgis_mid_ohio_regio_services.list` · `GET /services` · passed 3/3 live tests, ~2076 ms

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

### Rio Reimagined v2 (Mid-Ohio Regional Planning Commission TranSystems Corporat…

`government.usgis_mid_ohio_regio_top1.get` · `GET /services/Rio_Reimagined_v2/FeatureServer/1/query` · passed 3/3 live tests, ~128 ms

Rio Reimagined v2, published by Mid-Ohio Regional Planning Commission TranSystems Corporation of Ohio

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

### E M Study Participation WFL1 (Mid-Ohio Regional Planning Commission TranSyste…

`government.usgis_mid_ohio_regio_top2.get` · `GET /services/E_M_Study_Participation_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~154 ms

Summary of what we've heard from the public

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

### Get rows from any data layer published by Mid-Ohio Regional Planning Commissi…

`government.usgis_mid_ohio_regio_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~71 ms

Get rows from any data layer published by Mid-Ohio Regional Planning Commission TranSystems Corporation of Ohio

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Rio_Reimagined_v2"` |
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
    "service": "Rio_Reimagined_v2",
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

## Not used

- `/services/PEDESTRIAN_Proposed_Priority_Network_Update/FeatureServer/0/query`: failed live test: site returned an error

