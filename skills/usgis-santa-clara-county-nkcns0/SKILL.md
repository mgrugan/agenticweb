# Santa Clara County

Public records and map data published by Santa Clara County in the United States: Schools, ChildCareCenterPreschoolAges 2To5.

- **Category:** government
- **Website:** https://services.arcgis.com/NkcnS0qk4w2wasOJ/arcgis/rest/services
- **API:** https://services.arcgis.com/NkcnS0qk4w2wasOJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Santa Clara County

`government.usgis_santa_clara_co_services.list` · `GET /services` · passed 3/3 live tests, ~391 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_santa_clara_co_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Schools (Santa Clara County)

`government.usgis_santa_clara_co_top1.get` · `GET /services/SCCSchools/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

Feature service providing a comprehensive dataset (Year 2015)on schools, school districts and school land areas within Santa Clara County.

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
  "action": "government.usgis_santa_clara_co_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Santa Clara County

`government.usgis_santa_clara_co_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~47 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SCCSchools"` |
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
  "action": "government.usgis_santa_clara_co_rows.get",
  "inputs": {
    "service": "SCCSchools",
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

- `/services/ChildCareCenterPreschoolAges_2To5/FeatureServer/0/query`: failed live test: site returned an error

