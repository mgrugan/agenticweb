# Philadelphia Department of Planning and Development

Public records and map data published by Philadelphia Department of Planning and Development in the United States: PHL GSI WebMap WFL1, Catchment Area Story Map WFL1, Service Area Analysis WFL1.

- **Category:** government
- **Website:** https://services.arcgis.com/707Mk8fFdkSwTkI9/arcgis/rest/services
- **API:** https://services.arcgis.com/707Mk8fFdkSwTkI9/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Philadelphia Department of Planning a…

`government.usgis_philadelphia_d_services.list` · `GET /services` · passed 3/3 live tests, ~2368 ms

List the map data services published by Philadelphia Department of Planning and Development

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_philadelphia_d_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PHL GSI WebMap WFL1 (Philadelphia Department of Planning and Development)

`government.usgis_philadelphia_d_top1.get` · `GET /services/PHL_GSI_WebMap_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~147 ms

Many combined sewer systems (CSS) remain from the country’s early infrastructure and are designed to occasionally overflow, discharging wastewater to local waterways and water supplies. This project identified regions in Philadelphia where targeted private investment in green stormwater infrastructu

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
  "action": "government.usgis_philadelphia_d_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Catchment Area Story Map WFL1 (Philadelphia Department of Planning and Develo…

`government.usgis_philadelphia_d_top2.get` · `GET /services/Catchment_Area_Story_Map_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~211 ms

All maps needed for the catchment area story map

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
  "action": "government.usgis_philadelphia_d_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Service Area Analysis WFL1 (Philadelphia Department of Planning and Development)

`government.usgis_philadelphia_d_top3.get` · `GET /services/Service_Area_Analysis_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~126 ms

Other services in West Philly that cedar campus is looking to provide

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
  "action": "government.usgis_philadelphia_d_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Philadelphia Department of Planning…

`government.usgis_philadelphia_d_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~58 ms

Get rows from any data layer published by Philadelphia Department of Planning and Development

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PHL_GSI_WebMap_WFL1"` |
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
  "action": "government.usgis_philadelphia_d_rows.get",
  "inputs": {
    "service": "PHL_GSI_WebMap_WFL1",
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

