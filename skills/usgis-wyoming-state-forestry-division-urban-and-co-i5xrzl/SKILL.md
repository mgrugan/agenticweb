# Wyoming State Forestry Division Urban and Community Forestry Program

Public records and map data published by Wyoming State Forestry Division Urban and Community Forestry Program in the United States: draft activity data, Counties, WyEcoPrecipZones.

- **Category:** government
- **Website:** https://services1.arcgis.com/i5xRZLABP6oUOcld/arcgis/rest/services
- **API:** https://services1.arcgis.com/i5xRZLABP6oUOcld/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Wyoming State Forestry Division Urban…

`government.usgis_wyoming_state_services.list` · `GET /services` · passed 3/3 live tests, ~149 ms

List the map data services published by Wyoming State Forestry Division Urban and Community Forestry Program

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wyoming_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Draft activity data (Wyoming State Forestry Division Urban and Community Fore…

`government.usgis_wyoming_state_top1.get` · `GET /services/draft_activity_data/FeatureServer/0/query` · passed 3/3 live tests, ~208 ms

Activities on all ownerships from 2010 to 2012 (calendar year).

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
  "action": "government.usgis_wyoming_state_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Counties (Wyoming State Forestry Division Urban and Community Forestry Program)

`government.usgis_wyoming_state_top2.get` · `GET /services/Counties/FeatureServer/0/query` · passed 3/3 live tests, ~138 ms

Wyoming counties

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
  "action": "government.usgis_wyoming_state_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Wyoming State Forestry Division Urb…

`government.usgis_wyoming_state_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~164 ms

Get rows from any data layer published by Wyoming State Forestry Division Urban and Community Forestry Program

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"draft_activity_data"` |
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
  "action": "government.usgis_wyoming_state_rows.get",
  "inputs": {
    "service": "draft_activity_data",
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

- `/services/Wy_Eco_Precip_Zones/FeatureServer/0/query`: failed live test: site returned an error

