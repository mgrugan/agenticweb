# Idaho Geological Survey

Public records and map data published by Idaho Geological Survey in the United States: IdahoBoundary, Mines SilverValley, HotSpots Point.

- **Category:** government
- **Website:** https://services7.arcgis.com/X8oyxuQndFl6Ahrz/arcgis/rest/services
- **API:** https://services7.arcgis.com/X8oyxuQndFl6Ahrz/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Idaho Geological Survey

`government.usgis_idaho_geologic_services.list` · `GET /services` · passed 3/3 live tests, ~207 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_idaho_geologic_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### IdahoBoundary (Idaho Geological Survey)

`government.usgis_idaho_geologic_top1.get` · `GET /services/IdahoBoundary/FeatureServer/33/query` · passed 3/3 live tests, ~471 ms

IdahoBoundary, published by Idaho Geological Survey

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
  "action": "government.usgis_idaho_geologic_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Mines SilverValley (Idaho Geological Survey)

`government.usgis_idaho_geologic_top2.get` · `GET /services/Mines_SilverValley/FeatureServer/4/query` · passed 3/3 live tests, ~194 ms

Mines SilverValley, published by Idaho Geological Survey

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
  "action": "government.usgis_idaho_geologic_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HotSpots Point (Idaho Geological Survey)

`government.usgis_idaho_geologic_top3.get` · `GET /services/HotSpots_Point/FeatureServer/54/query` · passed 3/3 live tests, ~95 ms

HotSpots Point, published by Idaho Geological Survey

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
  "action": "government.usgis_idaho_geologic_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Idaho Geological Survey

`government.usgis_idaho_geologic_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~41 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"IdahoBoundary"` |
| `layer` | yes | integer | `33` |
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
  "action": "government.usgis_idaho_geologic_rows.get",
  "inputs": {
    "service": "IdahoBoundary",
    "layer": 33,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

