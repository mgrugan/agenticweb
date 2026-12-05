# Data is sourced from USDA Low Income Low Access to Food.

Public records and map data published by Data is sourced from USDA Low Income Low Access to Food. in the United States: Greater Cincinnati USDA LILA, SargeantPark Boundary, Landslide Susceptibility (NASA DEVELOP, 2021).

- **Category:** government
- **Website:** https://services4.arcgis.com/gWjyfGVXxIvEBl5c/arcgis/rest/services
- **API:** https://services4.arcgis.com/gWjyfGVXxIvEBl5c/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Data is sourced from USDA Low Income …

`government.usgis_data_is_source_services.list` · `GET /services` · passed 3/3 live tests, ~480 ms

List the map data services published by Data is sourced from USDA Low Income Low Access to Food.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_data_is_source_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Greater Cincinnati USDA LILA (Data is sourced from USDA Low Income Low Access…

`government.usgis_data_is_source_top1.get` · `GET /services/Greater_Cincinnati_USDA_LILA/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

USDA Low Income Low Access to Food data symbolized on Census Tracts. This map shows this data to the extent of the Greater Cincinnati Area.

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
  "action": "government.usgis_data_is_source_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SargeantPark Boundary (Data is sourced from USDA Low Income Low Access to Food.)

`government.usgis_data_is_source_top2.get` · `GET /services/SargeantPark_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~82 ms

Boundary of Sargeant Park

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
  "action": "government.usgis_data_is_source_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Landslide Susceptibility (NASA DEVELOP, 2021) (Data is sourced from USDA Low …

`government.usgis_data_is_source_top3.get` · `GET /services/NASA_DEVELOP_BG/FeatureServer/40/query` · passed 3/3 live tests, ~136 ms

Displays likelihood of landslide occurences throughout Greater Cincinnati.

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
  "action": "government.usgis_data_is_source_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Data is sourced from USDA Low Incom…

`government.usgis_data_is_source_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~635 ms

Get rows from any data layer published by Data is sourced from USDA Low Income Low Access to Food.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Greater_Cincinnati_USDA_LILA"` |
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
  "action": "government.usgis_data_is_source_rows.get",
  "inputs": {
    "service": "Greater_Cincinnati_USDA_LILA",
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

