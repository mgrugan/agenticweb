# County of Santa Cruz

Public records and map data published by County of Santa Cruz in the United States: County Supervisor Districts, Road Closures View, City Limits.

- **Category:** government
- **Website:** https://services1.arcgis.com/jJfZghspGKh8J9Jm/arcgis/rest/services
- **API:** https://services1.arcgis.com/jJfZghspGKh8J9Jm/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by County of Santa Cruz

`government.usgis_county_of_sant_services.list` · `GET /services` · passed 3/3 live tests, ~347 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_county_of_sant_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### County Supervisor Districts (County of Santa Cruz)

`government.usgis_county_of_sant_top1.get` · `GET /services/County_Supervisor_Districts/FeatureServer/18/query` · passed 3/3 live tests, ~122 ms

Santa Cruz County Board of Supervisors Districts 1-5.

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
  "action": "government.usgis_county_of_sant_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Road Closures View (County of Santa Cruz)

`government.usgis_county_of_sant_top2.get` · `GET /services/Road_Closures_View/FeatureServer/0/query` · passed 3/3 live tests, ~118 ms

View layer that maintains DPW Road Closures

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
  "action": "government.usgis_county_of_sant_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Limits (County of Santa Cruz)

`government.usgis_county_of_sant_top3.get` · `GET /services/City_Limits/FeatureServer/16/query` · passed 3/3 live tests, ~116 ms

Polygon extents representing the boundaries of incorporated Cities within Santa Cruz County, California.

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
  "action": "government.usgis_county_of_sant_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by County of Santa Cruz

`government.usgis_county_of_sant_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~116 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"County_Supervisor_Districts"` |
| `layer` | yes | integer | `18` |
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
  "action": "government.usgis_county_of_sant_rows.get",
  "inputs": {
    "service": "County_Supervisor_Districts",
    "layer": 18,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

