# United States Department of Housing and Urban Development

Public records and map data published by United States Department of Housing and Urban Development in the United States: 4118 publish WFL1, LACounty Flooding February2024, Circle LAGS.

- **Category:** government
- **Website:** https://services9.arcgis.com/tuaF829zGxPzrij9/arcgis/rest/services
- **API:** https://services9.arcgis.com/tuaF829zGxPzrij9/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by United States Department of Housing a…

`government.usgis_united_states_services.list` · `GET /services` · passed 3/3 live tests, ~2458 ms

List the map data services published by United States Department of Housing and Urban Development

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_united_states_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 4118 publish WFL1 (United States Department of Housing and Urban Development)

`government.usgis_united_states_top1.get` · `GET /services/4118_publish_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

4118 publish WFL1, published by United States Department of Housing and Urban Development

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
  "action": "government.usgis_united_states_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LACounty Flooding February2024 (United States Department of Housing and Urban…

`government.usgis_united_states_top2.get` · `GET /services/LACounty_Flooding_February2024/FeatureServer/1/query` · passed 3/3 live tests, ~85 ms

LACounty Flooding February2024, published by United States Department of Housing and Urban Development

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
  "action": "government.usgis_united_states_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by United States Department of Housing…

`government.usgis_united_states_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

Get rows from any data layer published by United States Department of Housing and Urban Development

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"4118_publish_WFL1"` |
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
  "action": "government.usgis_united_states_rows.get",
  "inputs": {
    "service": "4118_publish_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

## Not used

- `/services/Circle_LAGS/FeatureServer/0/query`: failed live test: site returned an error

