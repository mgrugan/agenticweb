# US Census Bureau and MS Department of Education.

Public records and map data published by US Census Bureau and MS Department of Education. in the United States: Emergency Operations, Utilities, SCHOOL DISTRICT BOUNDARIES.

- **Category:** government
- **Website:** https://services8.arcgis.com/EPmd9E80DVjVOYp6/arcgis/rest/services
- **API:** https://services8.arcgis.com/EPmd9E80DVjVOYp6/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by US Census Bureau and MS Department of…

`government.usgis_us_census_bure_services.list` · `GET /services` · passed 3/3 live tests, ~128 ms

List the map data services published by US Census Bureau and MS Department of Education.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_us_census_bure_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Emergency Operations (US Census Bureau and MS Department of Education.)

`government.usgis_us_census_bure_top1.get` · `GET /services/Emergency_Operations/FeatureServer/1/query` · passed 3/3 live tests, ~85 ms

Emergency Operations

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
  "action": "government.usgis_us_census_bure_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Utilities (US Census Bureau and MS Department of Education.)

`government.usgis_us_census_bure_top2.get` · `GET /services/Utilities/FeatureServer/1/query` · passed 3/3 live tests, ~100 ms

Utilities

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
  "action": "government.usgis_us_census_bure_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SCHOOL DISTRICT BOUNDARIES (US Census Bureau and MS Department of Education.)

`government.usgis_us_census_bure_top3.get` · `GET /services/SCHOOL_DISTRICT_BOUNDARIES/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

SCHOOL DISTRICT BOUNDARIES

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
  "action": "government.usgis_us_census_bure_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by US Census Bureau and MS Department …

`government.usgis_us_census_bure_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

Get rows from any data layer published by US Census Bureau and MS Department of Education.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Emergency_Operations"` |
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
  "action": "government.usgis_us_census_bure_rows.get",
  "inputs": {
    "service": "Emergency_Operations",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

