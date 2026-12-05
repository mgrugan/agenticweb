# Data Source: St. Lawrence County (NY) Department of Highways

Public records and map data published by Data Source: St. Lawrence County (NY) Department of Highways in the United States: NYS Counties, Bridge Conditions, VT climbing areas and routes WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/6mQtfhEoigYsSVnw/arcgis/rest/services
- **API:** https://services1.arcgis.com/6mQtfhEoigYsSVnw/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Data Source: St. Lawrence County (NY)…

`government.usgis_data_source_st_services.list` · `GET /services` · passed 3/3 live tests, ~483 ms

List the map data services published by Data Source: St. Lawrence County (NY) Department of Highways

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_data_source_st_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NYS Counties (Data Source: St. Lawrence County (NY) Department of Highways)

`government.usgis_data_source_st_top1.get` · `GET /services/NYS_Counties/FeatureServer/0/query` · passed 3/3 live tests, ~220 ms

New York state counties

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
  "action": "government.usgis_data_source_st_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### VT climbing areas and routes WFL1 (Data Source: St. Lawrence County (NY) Depa…

`government.usgis_data_source_st_top3.get` · `GET /services/VT_climbing_areas_and_routes_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

Vermont rock climbing areas and routes, grades 5.7 to 5.10b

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
  "action": "government.usgis_data_source_st_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Data Source: St. Lawrence County (N…

`government.usgis_data_source_st_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~163 ms

Get rows from any data layer published by Data Source: St. Lawrence County (NY) Department of Highways

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NYS_Counties"` |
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
  "action": "government.usgis_data_source_st_rows.get",
  "inputs": {
    "service": "NYS_Counties",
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

- `/services/Bridge_Conditions/FeatureServer/0/query`: failed live test: site returned an error

