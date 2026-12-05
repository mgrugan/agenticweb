# Idaho Geological Survey

Public records and map data published by Idaho Geological Survey in the United States: IdahoGeologyStateMap2012, PLSS1, Stanley EQ Webmap.

- **Category:** government
- **Website:** https://services.arcgis.com/WLhB60Nqwp4NnHz3/arcgis/rest/services
- **API:** https://services.arcgis.com/WLhB60Nqwp4NnHz3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Idaho Geological Survey

`government.usgis_idaho_geologic_services.list` · `GET /services` · passed 3/3 live tests, ~2062 ms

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

### IdahoGeologyStateMap2012 (Idaho Geological Survey)

`government.usgis_idaho_geologic_top1.get` · `GET /services/IdahoGeologyStateMap2012/FeatureServer/0/query` · passed 3/3 live tests, ~145 ms

Geologic map of Idaho: map unit polygons. From "Geologic Map of Idaho" by Reed S. Lewis, Paul K. Link, Loudon R. Stanford, and Sean P. Long, Idaho Geological Survey Map 9, 2012, Scale, 1:750,000.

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

### PLSS1 (Idaho Geological Survey)

`government.usgis_idaho_geologic_top2.get` · `GET /services/PLSS1/FeatureServer/0/query` · passed 3/3 live tests, ~180 ms

Estimated Idaho PLSS reference for Idaho Geological Survey web map applications.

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

### Stanley EQ Webmap (Idaho Geological Survey)

`government.usgis_idaho_geologic_top3.get` · `GET /services/Stanley_EQ_Webmap/FeatureServer/0/query` · passed 3/3 live tests, ~154 ms

Layers for Stanley EQ webmap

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

`government.usgis_idaho_geologic_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~703 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"IdahoGeologyStateMap2012"` |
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
  "action": "government.usgis_idaho_geologic_rows.get",
  "inputs": {
    "service": "IdahoGeologyStateMap2012",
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

