# Town of Chapel Hill Office of Planning and Sustainability

Public records and map data published by Town of Chapel Hill Office of Planning and Sustainability in the United States: EmergencyCallBoxes, Police Arrests Made, Police Incident Reports Written.

- **Category:** government
- **Website:** https://services2.arcgis.com/7KRXAKALbBGlCW77/arcgis/rest/services
- **API:** https://services2.arcgis.com/7KRXAKALbBGlCW77/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Chapel Hill Office of Plannin…

`government.usgis_town_of_chapel_services.list` · `GET /services` · passed 3/3 live tests, ~734 ms

List the map data services published by Town of Chapel Hill Office of Planning and Sustainability

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_town_of_chapel_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### EmergencyCallBoxes (Town of Chapel Hill Office of Planning and Sustainability)

`government.usgis_town_of_chapel_top1.get` · `GET /services/EmergencyCallBoxes/FeatureServer/0/query` · passed 3/3 live tests, ~174 ms

Emergency Call Boxes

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
  "action": "government.usgis_town_of_chapel_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Town of Chapel Hill Office of Plann…

`government.usgis_town_of_chapel_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~143 ms

Get rows from any data layer published by Town of Chapel Hill Office of Planning and Sustainability

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"EmergencyCallBoxes"` |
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
  "action": "government.usgis_town_of_chapel_rows.get",
  "inputs": {
    "service": "EmergencyCallBoxes",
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

- `/services/Police_Arrests_Made_New/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Recoded_Incidents_New/FeatureServer/0/query`: failed live test: site returned an error

