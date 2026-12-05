# Kansas Department of Labor

Public records and map data published by Kansas Department of Labor in the United States: ALJ Judges view, County SHARPWithin view, County OEWS.

- **Category:** government
- **Website:** https://services5.arcgis.com/GTDBZqgSub0cYTMz/arcgis/rest/services
- **API:** https://services5.arcgis.com/GTDBZqgSub0cYTMz/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Kansas Department of Labor

`government.usgis_kansas_departm_services.list` · `GET /services` · passed 3/3 live tests, ~227 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_kansas_departm_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ALJ Judges view (Kansas Department of Labor)

`government.usgis_kansas_departm_top1.get` · `GET /services/ALJ_Judges_view/FeatureServer/2/query` · passed 3/3 live tests, ~133 ms

Administrative Law Judge (ALJ) districts by county created from the 2023 map provided by Workers Compensation. Polygon features representing the generalized boundaries of all counties within the state of Kansas. This dataset is used for mapping, analysis, and reference purposes.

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
  "action": "government.usgis_kansas_departm_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### County SHARPWithin view (Kansas Department of Labor)

`government.usgis_kansas_departm_top2.get` · `GET /services/County_SHARPWithin_view/FeatureServer/0/query` · passed 3/3 live tests, ~137 ms

View of Kansas counties with a count of how many SHARP companies are in each county.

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
  "action": "government.usgis_kansas_departm_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### County OEWS (Kansas Department of Labor)

`government.usgis_kansas_departm_top3.get` · `GET /services/County_OEWS/FeatureServer/1/query` · passed 3/3 live tests, ~107 ms

The latest OEWS data for Kansas counties. Includes all percentiles and wage categories for each available county.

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
  "action": "government.usgis_kansas_departm_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Kansas Department of Labor

`government.usgis_kansas_departm_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ALJ_Judges_view"` |
| `layer` | yes | integer | `2` |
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
  "action": "government.usgis_kansas_departm_rows.get",
  "inputs": {
    "service": "ALJ_Judges_view",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

