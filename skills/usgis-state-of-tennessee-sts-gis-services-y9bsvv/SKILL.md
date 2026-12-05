# State of Tennessee STS GIS Services

Public records and map data published by State of Tennessee STS GIS Services in the United States: Streams 2020 5 County Clip, City Boundaries 2020, DOE Facilities On Res.

- **Category:** government
- **Website:** https://services9.arcgis.com/Y9BsVvZjCwSeRdHU/arcgis/rest/services
- **API:** https://services9.arcgis.com/Y9BsVvZjCwSeRdHU/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by State of Tennessee STS GIS Services

`government.usgis_state_of_tenne_services.list` · `GET /services` · passed 3/3 live tests, ~158 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_state_of_tenne_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Streams 2020 5 County Clip (State of Tennessee STS GIS Services)

`government.usgis_state_of_tenne_top1.get` · `GET /services/Streams_2020_5_County_Clip/FeatureServer/0/query` · passed 3/3 live tests, ~636 ms

Line layer for streams and rivers in the 5 county area surrounding DOE's Oak Ridge Reservation in Tennessee.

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
  "action": "government.usgis_state_of_tenne_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Boundaries 2020 (State of Tennessee STS GIS Services)

`government.usgis_state_of_tenne_top2.get` · `GET /services/City_Boundaries_2020/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

City boundaries for the State of Tennessee.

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
  "action": "government.usgis_state_of_tenne_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DOE Facilities On Res (State of Tennessee STS GIS Services)

`government.usgis_state_of_tenne_top3.get` · `GET /services/DOE_Facilities_On_Res/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

The original intent for the creation of this data was to fulfill the need for current, accurate, and consistent geographic data for the Oak Ridge Reservation (ORR) in Oak Ridge, Tennessee.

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
  "action": "government.usgis_state_of_tenne_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by State of Tennessee STS GIS Services

`government.usgis_state_of_tenne_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~37 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Streams_2020_5_County_Clip"` |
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
  "action": "government.usgis_state_of_tenne_rows.get",
  "inputs": {
    "service": "Streams_2020_5_County_Clip",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

