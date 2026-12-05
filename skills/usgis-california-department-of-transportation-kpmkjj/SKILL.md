# California Department of Transportation

Public records and map data published by California Department of Transportation in the United States: Klamath World Fish Migration Day Feature Layer, Bridges, Klamath WFMD Webmap WFL1.

- **Category:** government
- **Website:** https://services.arcgis.com/kpMKjjLr8H1rZ4XO/arcgis/rest/services
- **API:** https://services.arcgis.com/kpMKjjLr8H1rZ4XO/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California Department of Transportation

`government.usgis_california_dep_services.list` · `GET /services` · passed 3/3 live tests, ~563 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_california_dep_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Klamath World Fish Migration Day Feature Layer (California Department of Tran…

`government.usgis_california_dep_top1.get` · `GET /services/Klamath_World_Fish_Migration_Day_Feature_Layer/FeatureServer/0/query` · passed 3/3 live tests, ~121 ms

Feature Layers for use in the Klamath Basin WFMD StoryMap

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
  "action": "government.usgis_california_dep_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Bridges (California Department of Transportation)

`government.usgis_california_dep_top2.get` · `GET /services/Bridges/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

This point feature class represents bridges located on the California State Highway System.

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
  "action": "government.usgis_california_dep_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Klamath WFMD Webmap WFL1 (California Department of Transportation)

`government.usgis_california_dep_top3.get` · `GET /services/Klamath_WFMD_Webmap_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~121 ms

Webmap to support the Klamath Basin World Fish Migration Day StoryMap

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
  "action": "government.usgis_california_dep_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by California Department of Transporta…

`government.usgis_california_dep_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~82 ms

Get rows from any data layer published by California Department of Transportation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Klamath_World_Fish_Migration_Day_Feature_Layer"` |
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
  "action": "government.usgis_california_dep_rows.get",
  "inputs": {
    "service": "Klamath_World_Fish_Migration_Day_Feature_Layer",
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

