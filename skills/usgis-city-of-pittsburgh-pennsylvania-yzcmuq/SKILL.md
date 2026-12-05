# City of Pittsburgh Pennsylvania

Public records and map data published by City of Pittsburgh Pennsylvania in the United States: City Limits, Citipark Facilities, Pittsburgh City Boundary.

- **Category:** government
- **Website:** https://services1.arcgis.com/YZCmUqbcsUpOKfj7/arcgis/rest/services
- **API:** https://services1.arcgis.com/YZCmUqbcsUpOKfj7/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Pittsburgh Pennsylvania

`government.usgis_city_of_pittsb_services.list` · `GET /services` · passed 3/3 live tests, ~840 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_pittsb_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Limits (City of Pittsburgh Pennsylvania)

`government.usgis_city_of_pittsb_top1.get` · `GET /services/City_Limits/FeatureServer/0/query` · passed 3/3 live tests, ~103 ms

Boundaries of the City of Pittsburgh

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
  "action": "government.usgis_city_of_pittsb_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Citipark Facilities (City of Pittsburgh Pennsylvania)

`government.usgis_city_of_pittsb_top2.get` · `GET /services/Citipark_Facilities/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

Citipark Facilities (HAL and Rec Centers, Pools, Spray Parks, Playgrounds)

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
  "action": "government.usgis_city_of_pittsb_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Pittsburgh City Boundary (City of Pittsburgh Pennsylvania)

`government.usgis_city_of_pittsb_top3.get` · `GET /services/CityBoundary/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

City boundary - Based on 2010 Census Data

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
  "action": "government.usgis_city_of_pittsb_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Pittsburgh Pennsylvania

`government.usgis_city_of_pittsb_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~75 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"City_Limits"` |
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
  "action": "government.usgis_city_of_pittsb_rows.get",
  "inputs": {
    "service": "City_Limits",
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

