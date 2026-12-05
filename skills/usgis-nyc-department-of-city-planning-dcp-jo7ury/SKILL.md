# NYC Department of City Planning (DCP)

Public records and map data published by NYC Department of City Planning (DCP) in the United States: Borough Boundaries, Neighborhood Development Areas, LEP 2023 WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/Jo7URyLmAn2y2JQO/arcgis/rest/services
- **API:** https://services1.arcgis.com/Jo7URyLmAn2y2JQO/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYC Department of City Planning (DCP)

`government.usgis_nyc_department_services.list` · `GET /services` · passed 3/3 live tests, ~128 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nyc_department_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Borough Boundaries (NYC Department of City Planning (DCP))

`government.usgis_nyc_department_top1.get` · `GET /services/Borough_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~164 ms

The borough boundaries for New York City, clipped to the shoreline.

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
  "action": "government.usgis_nyc_department_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LEP 2023 WFL1 (NYC Department of City Planning (DCP))

`government.usgis_nyc_department_top3.get` · `GET /services/LEP_2023_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

LEP 2023 WFL1, published by NYC Department of City Planning (DCP)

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
  "action": "government.usgis_nyc_department_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NYC Department of City Planning (DCP)

`government.usgis_nyc_department_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~193 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Borough_Boundaries"` |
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
  "action": "government.usgis_nyc_department_rows.get",
  "inputs": {
    "service": "Borough_Boundaries",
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

- `/services/Neighborhood_Development_Areas/FeatureServer/0/query`: failed live test: site returned an error

