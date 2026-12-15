# Arizona Department of Water Resources (ADWR)

Public records and map data published by Arizona Department of Water Resources (ADWR) in the United States: Arizona Reservations WFL1, Saguaro National Park Trails LT, Protected Places.

- **Category:** government
- **Website:** https://services3.arcgis.com/iuNbZYJOrAYBrPyC/arcgis/rest/services
- **API:** https://services3.arcgis.com/iuNbZYJOrAYBrPyC/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Arizona Department of Water Resources…

`government.usgis_arizona_depart_services.list` · `GET /services` · passed 3/3 live tests, ~4592 ms

List the map data services published by Arizona Department of Water Resources (ADWR)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arizona_depart_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Arizona Reservations WFL1 (Arizona Department of Water Resources (ADWR))

`government.usgis_arizona_depart_top1.get` · `GET /services/Arizona_Reservations_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~64 ms

This is a map of Arizona and the Tribal Reservation land inside of it, made as part of Intro GIS final.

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
  "action": "government.usgis_arizona_depart_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Protected Places (Arizona Department of Water Resources (ADWR))

`government.usgis_arizona_depart_top3.get` · `GET /services/Protected_places_2/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

Protected Places, published by Arizona Department of Water Resources (ADWR)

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
  "action": "government.usgis_arizona_depart_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Arizona Department of Water Resourc…

`government.usgis_arizona_depart_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~14 ms

Get rows from any data layer published by Arizona Department of Water Resources (ADWR)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Arizona_Reservations_WFL1"` |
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
  "action": "government.usgis_arizona_depart_rows.get",
  "inputs": {
    "service": "Arizona_Reservations_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/Saguaro_National_Park_Trails_LT/FeatureServer/0/query`: failed live test: site returned an error

