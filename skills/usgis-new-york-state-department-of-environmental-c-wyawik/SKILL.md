# New York State Department of Environmental Conservation

Public records and map data published by New York State Department of Environmental Conservation in the United States: Streets View Layer 2024, Wetlands Web Layer, Lighting District WFL1.

- **Category:** government
- **Website:** https://services2.arcgis.com/wyaWIkxBL9rvTGzh/arcgis/rest/services
- **API:** https://services2.arcgis.com/wyaWIkxBL9rvTGzh/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by New York State Department of Environm…

`government.usgis_new_york_state_services.list` · `GET /services` · passed 3/3 live tests, ~219 ms

List the map data services published by New York State Department of Environmental Conservation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_new_york_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Streets View Layer 2024 (New York State Department of Environmental Conservat…

`government.usgis_new_york_state_top1.get` · `GET /services/Streets_View_Layer/FeatureServer/0/query` · passed 3/3 live tests, ~153 ms

Town of Webster Streets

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
  "action": "government.usgis_new_york_state_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Wetlands Web Layer (New York State Department of Environmental Conservation)

`government.usgis_new_york_state_top2.get` · `GET /services/Wetlands_Web_Layer/FeatureServer/0/query` · passed 3/3 live tests, ~135 ms

State Wetlands, Federal Wetlands, Monroe Checkzones, 239 BufferAllAreas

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
  "action": "government.usgis_new_york_state_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Lighting District WFL1 (New York State Department of Environmental Conservation)

`government.usgis_new_york_state_top3.get` · `GET /services/Lighting_District_WFL1/FeatureServer/3/query` · passed 3/3 live tests, ~183 ms

Lighting District Town Of Webster 2023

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
  "action": "government.usgis_new_york_state_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by New York State Department of Enviro…

`government.usgis_new_york_state_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

Get rows from any data layer published by New York State Department of Environmental Conservation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Streets_View_Layer"` |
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
  "action": "government.usgis_new_york_state_rows.get",
  "inputs": {
    "service": "Streets_View_Layer",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

