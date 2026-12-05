# US Census Bureau and MS Department of Education.

Public records and map data published by US Census Bureau and MS Department of Education. in the United States: Chowan Feature Service, GreeneStatic, Pamlico Static.

- **Category:** government
- **Website:** https://services3.arcgis.com/nJbIFHiSnaX0z0hS/arcgis/rest/services
- **API:** https://services3.arcgis.com/nJbIFHiSnaX0z0hS/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by US Census Bureau and MS Department of…

`government.usgis_us_census_bure_services.list` · `GET /services` · passed 3/3 live tests, ~238 ms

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

### Chowan Feature Service (US Census Bureau and MS Department of Education.)

`government.usgis_us_census_bure_top1.get` · `GET /services/Chowan_Feature_Service/FeatureServer/0/query` · passed 3/3 live tests, ~56 ms

Chowan_Feature_Service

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

### GreeneStatic (US Census Bureau and MS Department of Education.)

`government.usgis_us_census_bure_top2.get` · `GET /services/GreeneStatic/FeatureServer/0/query` · passed 3/3 live tests, ~142 ms

GreeneStatic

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

### Pamlico Static (US Census Bureau and MS Department of Education.)

`government.usgis_us_census_bure_top3.get` · `GET /services/Pamlico_Static/FeatureServer/0/query` · passed 3/3 live tests, ~57 ms

Pamlico_Static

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

`government.usgis_us_census_bure_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~29 ms

Get rows from any data layer published by US Census Bureau and MS Department of Education.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Chowan_Feature_Service"` |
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
  "action": "government.usgis_us_census_bure_rows.get",
  "inputs": {
    "service": "Chowan_Feature_Service",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

