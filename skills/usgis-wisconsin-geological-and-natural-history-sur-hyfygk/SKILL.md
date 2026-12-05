# Wisconsin Geological and Natural History Survey

Public records and map data published by Wisconsin Geological and Natural History Survey in the United States: Landforms of Wisconsin Web Layer, Quaternary 100K maps, Geologic Settings of Springs (archived / deprecated).

- **Category:** government
- **Website:** https://services5.arcgis.com/hYFYGk4BynrIaicK/arcgis/rest/services
- **API:** https://services5.arcgis.com/hYFYGk4BynrIaicK/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Wisconsin Geological and Natural Hist…

`government.usgis_wisconsin_geol_services.list` · `GET /services` · passed 3/3 live tests, ~322 ms

List the map data services published by Wisconsin Geological and Natural History Survey

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wisconsin_geol_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Landforms of Wisconsin Web Layer (Wisconsin Geological and Natural History Su…

`government.usgis_wisconsin_geol_top1.get` · `GET /services/Landforms_of_Wisconsin_Web_Layer/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

Landforms of Wisconsin Web Layer, published by Wisconsin Geological and Natural History Survey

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
  "action": "government.usgis_wisconsin_geol_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Quaternary 100K maps (Wisconsin Geological and Natural History Survey)

`government.usgis_wisconsin_geol_top2.get` · `GET /services/Quaternary_100K_maps/FeatureServer/1/query` · passed 3/3 live tests, ~107 ms

polygons in original colors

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
  "action": "government.usgis_wisconsin_geol_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Geologic Settings of Springs (archived / deprecated) (Wisconsin Geological an…

`government.usgis_wisconsin_geol_top3.get` · `GET /services/Geologic_Settings_of_Springs/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

How does the geology affect the way springs form in Wisconsin?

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
  "action": "government.usgis_wisconsin_geol_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Wisconsin Geological and Natural Hi…

`government.usgis_wisconsin_geol_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

Get rows from any data layer published by Wisconsin Geological and Natural History Survey

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Landforms_of_Wisconsin_Web_Layer"` |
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
  "action": "government.usgis_wisconsin_geol_rows.get",
  "inputs": {
    "service": "Landforms_of_Wisconsin_Web_Layer",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

