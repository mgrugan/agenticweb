# New Jersey Department of Environmental Protection

Public records and map data published by New Jersey Department of Environmental Protection in the United States: Newark Transportation, Newark Geographies, Newark Economic Development.

- **Category:** government
- **Website:** https://services1.arcgis.com/WAUuvHqqP3le2PMh/arcgis/rest/services
- **API:** https://services1.arcgis.com/WAUuvHqqP3le2PMh/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by New Jersey Department of Environmenta…

`government.usgis_new_jersey_dep_services.list` · `GET /services` · passed 3/3 live tests, ~241 ms

List the map data services published by New Jersey Department of Environmental Protection

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_new_jersey_dep_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Newark Transportation (New Jersey Department of Environmental Protection)

`government.usgis_new_jersey_dep_top1.get` · `GET /services/Newark_Transportation/FeatureServer/0/query` · passed 3/3 live tests, ~148 ms

Group of Basic Transportation Layers for the City of Newark. Includes: Airport, Rail Stations, Rail Lines, Light Rail Stations, Light Rail Lines, Bus Stops, Bus Lines, and the Newark Area Road Network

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
  "action": "government.usgis_new_jersey_dep_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Newark Geographies (New Jersey Department of Environmental Protection)

`government.usgis_new_jersey_dep_top2.get` · `GET /services/Newark_Geographies/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

Group of layers that represent the city's human and political geographies. Includes: Wards, Neighborhoods.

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
  "action": "government.usgis_new_jersey_dep_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Newark Economic Development (New Jersey Department of Environmental Protection)

`government.usgis_new_jersey_dep_top3.get` · `GET /services/Newark_Economic_Development/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

Group of layers describing the boundaries of economic development initiatives or redevelopment designations. Includes: Areas in Need of Redevelopment, Opportunity Zones, Urban Enterprise Zones.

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
  "action": "government.usgis_new_jersey_dep_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by New Jersey Department of Environmen…

`government.usgis_new_jersey_dep_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~65 ms

Get rows from any data layer published by New Jersey Department of Environmental Protection

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Newark_Transportation"` |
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
  "action": "government.usgis_new_jersey_dep_rows.get",
  "inputs": {
    "service": "Newark_Transportation",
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

