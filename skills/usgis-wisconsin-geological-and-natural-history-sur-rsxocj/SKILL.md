# WISCONSIN GEOLOGICAL AND NATURAL HISTORY SURVEY

Public records and map data published by WISCONSIN GEOLOGICAL AND NATURAL HISTORY SURVEY in the United States: Wisconsin Geology: Outcrop locations, Geology Summary View, Counties.

- **Category:** government
- **Website:** https://services8.arcgis.com/RSxoCJGNVoiAd2K8/arcgis/rest/services
- **API:** https://services8.arcgis.com/RSxoCJGNVoiAd2K8/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by WISCONSIN GEOLOGICAL AND NATURAL HIST…

`government.usgis_wisconsin_geol_services.list` · `GET /services` · passed 3/3 live tests, ~140 ms

List the map data services published by WISCONSIN GEOLOGICAL AND NATURAL HISTORY SURVEY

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

### Wisconsin Geology: Outcrop locations (WISCONSIN GEOLOGICAL AND NATURAL HISTOR…

`government.usgis_wisconsin_geol_top1.get` · `GET /services/Outcrops_Wisconsin/FeatureServer/0/query` · passed 3/3 live tests, ~153 ms

Wisconsin geology: Outcrop locations gathered from various sources including the Wisconsin Geological & Natural History Survey (WGNHS), USGS, and the author (https://wisconsingeology.blogspot.com/).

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

### Geology Summary View (WISCONSIN GEOLOGICAL AND NATURAL HISTORY SURVEY)

`government.usgis_wisconsin_geol_top2.get` · `GET /services/Geology_Summary/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

Wisconsin Geology summary polygons. Boundaries of polygons do not necessarily represent a geologic contact.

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

### Counties (WISCONSIN GEOLOGICAL AND NATURAL HISTORY SURVEY)

`government.usgis_wisconsin_geol_top3.get` · `GET /services/Counties/FeatureServer/0/query` · passed 3/3 live tests, ~71 ms

Wisconsin county boundaries.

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

### Get rows from any data layer published by WISCONSIN GEOLOGICAL AND NATURAL HI…

`government.usgis_wisconsin_geol_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

Get rows from any data layer published by WISCONSIN GEOLOGICAL AND NATURAL HISTORY SURVEY

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Outcrops_Wisconsin"` |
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
    "service": "Outcrops_Wisconsin",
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

