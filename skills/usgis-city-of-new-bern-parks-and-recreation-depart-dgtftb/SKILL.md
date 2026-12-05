# City of New Bern Parks and Recreation Department.

Public records and map data published by City of New Bern Parks and Recreation Department. in the United States: OnlineWaterSewerStatic, NB LIMWA SFHA, SFHA current.

- **Category:** government
- **Website:** https://services.arcgis.com/dgTfTbo7vv4DUTMz/arcgis/rest/services
- **API:** https://services.arcgis.com/dgTfTbo7vv4DUTMz/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of New Bern Parks and Recreation…

`government.usgis_city_of_new_be_services.list` · `GET /services` · passed 3/3 live tests, ~498 ms

List the map data services published by City of New Bern Parks and Recreation Department.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_new_be_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### OnlineWaterSewerStatic (City of New Bern Parks and Recreation Department.)

`government.usgis_city_of_new_be_top1.get` · `GET /services/OnlineWaterSewerStatic/FeatureServer/0/query` · passed 3/3 live tests, ~147 ms

City of New Bern Water, Sewer & Storm Water utilities static map 11/13/25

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
  "action": "government.usgis_city_of_new_be_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NB LIMWA SFHA (City of New Bern Parks and Recreation Department.)

`government.usgis_city_of_new_be_top2.get` · `GET /services/NB_LIMWA_SFHA/FeatureServer/0/query` · passed 3/3 live tests, ~129 ms

Areas inside the City of New Bern and its ETJ that are in the LIMWA flood area for wave action in coastal flooding events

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
  "action": "government.usgis_city_of_new_be_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of New Bern Parks and Recreati…

`government.usgis_city_of_new_be_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~112 ms

Get rows from any data layer published by City of New Bern Parks and Recreation Department.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"OnlineWaterSewerStatic"` |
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
  "action": "government.usgis_city_of_new_be_rows.get",
  "inputs": {
    "service": "OnlineWaterSewerStatic",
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

- `/services/SFHA_current/FeatureServer/0/query`: failed live test: site returned an error

