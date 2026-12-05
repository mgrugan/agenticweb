# Arkansas Game and Fish Commission

Public records and map data published by Arkansas Game and Fish Commission in the United States: Louisiana Wildlife Management Areas, Arkansas WMA.

- **Category:** government
- **Website:** https://services8.arcgis.com/d94Q2SC5G6CZf0Vt/arcgis/rest/services
- **API:** https://services8.arcgis.com/d94Q2SC5G6CZf0Vt/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Arkansas Game and Fish Commission

`government.usgis_arkansas_game_services.list` · `GET /services` · passed 3/3 live tests, ~117 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arkansas_game_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Louisiana Wildlife Management Areas (Arkansas Game and Fish Commission)

`government.usgis_arkansas_game_top1.get` · `GET /services/MyMapService/FeatureServer/0/query` · passed 3/3 live tests, ~103 ms

Louisiana Wildlife Management Areas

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
  "action": "government.usgis_arkansas_game_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Arkansas WMA (Arkansas Game and Fish Commission)

`government.usgis_arkansas_game_top2.get` · `GET /services/Arkansas_WMA/FeatureServer/0/query` · passed 3/3 live tests, ~78 ms

Arkansas Wildlife Management Areas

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
  "action": "government.usgis_arkansas_game_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Arkansas Game and Fish Commission

`government.usgis_arkansas_game_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MyMapService"` |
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
  "action": "government.usgis_arkansas_game_rows.get",
  "inputs": {
    "service": "MyMapService",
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

