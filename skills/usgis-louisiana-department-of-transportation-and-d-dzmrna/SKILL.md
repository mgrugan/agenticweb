# Louisiana Department of Transportation and Development

Public records and map data published by Louisiana Department of Transportation and Development in the United States: Louisiana State Boundary, Prison Points, New Orleans Boundary.

- **Category:** government
- **Website:** https://services4.arcgis.com/DZmRnAEdOfXI200k/arcgis/rest/services
- **API:** https://services4.arcgis.com/DZmRnAEdOfXI200k/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Louisiana Department of Transportatio…

`government.usgis_louisiana_depa_services.list` · `GET /services` · passed 3/3 live tests, ~801 ms

List the map data services published by Louisiana Department of Transportation and Development

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_louisiana_depa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Louisiana State Boundary (Louisiana Department of Transportation and Developm…

`government.usgis_louisiana_depa_top1.get` · `GET /services/Louisiana_State_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~122 ms

This feature class contains the state boundary of the State of Louisiana.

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
  "action": "government.usgis_louisiana_depa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Prison Points (Louisiana Department of Transportation and Development)

`government.usgis_louisiana_depa_top2.get` · `GET /services/Prison_Points/FeatureServer/0/query` · passed 3/3 live tests, ~138 ms

This feature class contains secure detention facilities for the Homeland Infrastructure Foundation Level Data (HIFLD) database. (https://gii.dhs.gov/HIFLD) The feature class uses the Prison Boundaries layer on HIFLD Open and uses Feature to Point to place a point in the center of the polygon. These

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
  "action": "government.usgis_louisiana_depa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Louisiana Department of Transportat…

`government.usgis_louisiana_depa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~551 ms

Get rows from any data layer published by Louisiana Department of Transportation and Development

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Louisiana_State_Boundary"` |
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
  "action": "government.usgis_louisiana_depa_rows.get",
  "inputs": {
    "service": "Louisiana_State_Boundary",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services4.arcgis.com.

## Not used

- `/services/New_Orleans_Boundary/FeatureServer/0/query`: failed live test: site returned an error

