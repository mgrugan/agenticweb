# County of Los Angeles

Public records and map data published by County of Los Angeles in the United States: LA County Boundary, Public Emergency Map Local Hazard Area View, WAZE Incidents for Display.

- **Category:** government
- **Website:** https://services.arcgis.com/RmCCgQtiZLDCtblq/arcgis/rest/services
- **API:** https://services.arcgis.com/RmCCgQtiZLDCtblq/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by County of Los Angeles

`government.usgis_county_of_los_services.list` · `GET /services` · passed 3/3 live tests, ~7791 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_county_of_los_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### LA County Boundary (County of Los Angeles)

`government.usgis_county_of_los_top1.get` · `GET /services/LA_County_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~66 ms

County of Los Angeles boundary for use in web maps and applications.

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
  "action": "government.usgis_county_of_los_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public Emergency Map Local Hazard Area View (County of Los Angeles)

`government.usgis_county_of_los_top2.get` · `GET /services/Public_Emergency_Map_Local_Hazard_Area_View/FeatureServer/0/query` · passed 3/3 live tests, ~129 ms

The hazard impact areas for an emergency incident.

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
  "action": "government.usgis_county_of_los_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by County of Los Angeles

`government.usgis_county_of_los_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"LA_County_Boundary"` |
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
  "action": "government.usgis_county_of_los_rows.get",
  "inputs": {
    "service": "LA_County_Boundary",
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

- `/services/WAZE_Incidents_for_Display/FeatureServer/0/query`: failed live test: site returned an error

