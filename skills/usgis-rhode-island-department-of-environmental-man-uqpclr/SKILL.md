# Rhode Island Department of Environmental Management

Public records and map data published by Rhode Island Department of Environmental Management in the United States: SwiftSpearBbase WFL1, Recreation & Conservation Areas, Poultney Trails.

- **Category:** government
- **Website:** https://services8.arcgis.com/uqPclRwaQvS8DI9B/arcgis/rest/services
- **API:** https://services8.arcgis.com/uqPclRwaQvS8DI9B/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Rhode Island Department of Environmen…

`government.usgis_rhode_island_d_services.list` · `GET /services` · passed 3/3 live tests, ~150 ms

List the map data services published by Rhode Island Department of Environmental Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_rhode_island_d_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SwiftSpearBbase WFL1 (Rhode Island Department of Environmental Management)

`government.usgis_rhode_island_d_top1.get` · `GET /services/SwiftSpearBbase_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~162 ms

Basemap for Swift & Spear Intersection Feasibility Study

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
  "action": "government.usgis_rhode_island_d_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Recreation & Conservation Areas (Rhode Island Department of Environmental Man…

`government.usgis_rhode_island_d_top2.get` · `GET /services/Recreation___Conservation2/FeatureServer/1/query` · passed 3/3 live tests, ~64 ms

Recreation & Conservation Areas, published by Rhode Island Department of Environmental Management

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
  "action": "government.usgis_rhode_island_d_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Poultney Trails (Rhode Island Department of Environmental Management)

`government.usgis_rhode_island_d_top3.get` · `GET /services/Poultney_Trails/FeatureServer/53/query` · passed 3/3 live tests, ~105 ms

Trails Layer for Poultney Vermont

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
  "action": "government.usgis_rhode_island_d_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Rhode Island Department of Environm…

`government.usgis_rhode_island_d_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~173 ms

Get rows from any data layer published by Rhode Island Department of Environmental Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SwiftSpearBbase_WFL1"` |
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
  "action": "government.usgis_rhode_island_d_rows.get",
  "inputs": {
    "service": "SwiftSpearBbase_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

