# Little Traverse Conservancy

Public records and map data published by Little Traverse Conservancy in the United States: Service Area, Working forest points, hunting points Sept15.

- **Category:** government
- **Website:** https://services.arcgis.com/M0RcaZONLNmkvwdY/arcgis/rest/services
- **API:** https://services.arcgis.com/M0RcaZONLNmkvwdY/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Little Traverse Conservancy

`government.usgis_little_travers_services.list` · `GET /services` · passed 3/3 live tests, ~204 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_little_travers_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Service Area (Little Traverse Conservancy)

`government.usgis_little_travers_top1.get` · `GET /services/Service_Area/FeatureServer/0/query` · passed 3/3 live tests, ~160 ms

LTC Service Area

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
  "action": "government.usgis_little_travers_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Working forest points (Little Traverse Conservancy)

`government.usgis_little_travers_top2.get` · `GET /services/Working_forest_points/FeatureServer/0/query` · passed 3/3 live tests, ~200 ms

Working Forests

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
  "action": "government.usgis_little_travers_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Hunting points Sept15 (Little Traverse Conservancy)

`government.usgis_little_travers_top3.get` · `GET /services/hunting_points_Sept15/FeatureServer/0/query` · passed 3/3 live tests, ~201 ms

hunting points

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
  "action": "government.usgis_little_travers_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Little Traverse Conservancy

`government.usgis_little_travers_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~154 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Service_Area"` |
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
  "action": "government.usgis_little_travers_rows.get",
  "inputs": {
    "service": "Service_Area",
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

