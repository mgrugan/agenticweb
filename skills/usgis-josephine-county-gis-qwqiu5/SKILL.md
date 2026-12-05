# Josephine county gis

Public records and map data published by Josephine county gis in the United States: JOCO JACO boundary, JOCO City Boundaries, JoCoParks Collector view.

- **Category:** government
- **Website:** https://services3.arcgis.com/qwqIu50nUr6wRrbz/arcgis/rest/services
- **API:** https://services3.arcgis.com/qwqIu50nUr6wRrbz/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Josephine county gis

`government.usgis_josephine_coun_services.list` · `GET /services` · passed 3/3 live tests, ~115 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_josephine_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### JOCO JACO boundary (Josephine county gis)

`government.usgis_josephine_coun_top1.get` · `GET /services/JOCO_JACO_boundary/FeatureServer/0/query` · passed 3/3 live tests, ~103 ms

Josephine and Jackson County combined boundaries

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
  "action": "government.usgis_josephine_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### JOCO City Boundaries (Josephine county gis)

`government.usgis_josephine_coun_top2.get` · `GET /services/JOCO_City_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~115 ms

Josephine County city boundaries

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
  "action": "government.usgis_josephine_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Josephine county gis

`government.usgis_josephine_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~102 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"JOCO_JACO_boundary"` |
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
  "action": "government.usgis_josephine_coun_rows.get",
  "inputs": {
    "service": "JOCO_JACO_boundary",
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

## Not used

- `/services/JoCoParks_Collector_view/FeatureServer/1/query`: failed live test: site returned an error

