# Oregon Department of Forestry

Public records and map data published by Oregon Department of Forestry in the United States: Jurisdiction Reference Layer, Evacuation Areas Public, PSPS Community Resource Centers.

- **Category:** government
- **Website:** https://services.arcgis.com/uUvqNMGPm7axC2dD/arcgis/rest/services
- **API:** https://services.arcgis.com/uUvqNMGPm7axC2dD/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Oregon Department of Forestry

`government.usgis_oregon_departm_services.list` · `GET /services` · passed 3/3 live tests, ~6201 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_oregon_departm_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Jurisdiction Reference Layer (Oregon Department of Forestry)

`government.usgis_oregon_departm_top1.get` · `GET /services/WeatherDashboard_Jurisdictions/FeatureServer/0/query` · passed 3/3 live tests, ~39 ms

Master jurisdictions reference layer. Includes both counties and tribes.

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
  "action": "government.usgis_oregon_departm_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Evacuation Areas Public (Oregon Department of Forestry)

`government.usgis_oregon_departm_top2.get` · `GET /services/Fire_Evacuation_Areas_Public/FeatureServer/0/query` · passed 3/3 live tests, ~753 ms

Statewide evacuation layer - showing evacuations across Oregon. Data is populated via local input, integrations with existing evacuation mapping software and applications.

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
  "action": "government.usgis_oregon_departm_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Oregon Department of Forestry

`government.usgis_oregon_departm_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"WeatherDashboard_Jurisdictions"` |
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
  "action": "government.usgis_oregon_departm_rows.get",
  "inputs": {
    "service": "WeatherDashboard_Jurisdictions",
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

- `/services/PSPS_Community_Resource_Centers/FeatureServer/0/query`: failed live test: site returned an error

