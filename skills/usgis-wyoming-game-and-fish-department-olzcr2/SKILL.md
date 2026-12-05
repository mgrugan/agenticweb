# Wyoming Game and Fish Department

Public records and map data published by Wyoming Game and Fish Department in the United States: CS FiberLine Publishing, Sage Grouse Core Areas Version 4, Exclosures.

- **Category:** government
- **Website:** https://services3.arcgis.com/OlZcR2a5WgcagJMt/arcgis/rest/services
- **API:** https://services3.arcgis.com/OlZcR2a5WgcagJMt/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Wyoming Game and Fish Department

`government.usgis_wyoming_game_a_services.list` · `GET /services` · passed 3/3 live tests, ~110 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wyoming_game_a_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CS FiberLine Publishing (Wyoming Game and Fish Department)

`government.usgis_wyoming_game_a_top1.get` · `GET /services/CS_FiberLine_Publishing/FeatureServer/35/query` · passed 3/3 live tests, ~71 ms

Information for permitting.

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
  "action": "government.usgis_wyoming_game_a_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sage Grouse Core Areas Version 4 (Wyoming Game and Fish Department)

`government.usgis_wyoming_game_a_top2.get` · `GET /services/Sage_Grouse_Core_Areas___Version_4/FeatureServer/4/query` · passed 3/3 live tests, ~77 ms

Figure out if you are in the Sage-Grouse Core Areas Version 4. Copied from: https://www.arcgis.com/home/item.html?id=0bb4ab87b95740568b10f57a7ab5512b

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
  "action": "government.usgis_wyoming_game_a_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Exclosures (Wyoming Game and Fish Department)

`government.usgis_wyoming_game_a_top3.get` · `GET /services/Exclosures/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

Sagebrush planting exclosures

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
  "action": "government.usgis_wyoming_game_a_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Wyoming Game and Fish Department

`government.usgis_wyoming_game_a_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CS_FiberLine_Publishing"` |
| `layer` | yes | integer | `35` |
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
  "action": "government.usgis_wyoming_game_a_rows.get",
  "inputs": {
    "service": "CS_FiberLine_Publishing",
    "layer": 35,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

