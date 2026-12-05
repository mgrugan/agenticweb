# Tree Pittsburgh and the University of Vermont

Public records and map data published by Tree Pittsburgh and the University of Vermont in the United States: GSI Hot Spots WFL1, Ripple Map WFL1, Clean Watershed Boundary.

- **Category:** government
- **Website:** https://services.arcgis.com/PcBYuZP9vTIZ3FcN/arcgis/rest/services
- **API:** https://services.arcgis.com/PcBYuZP9vTIZ3FcN/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Tree Pittsburgh and the University of…

`government.usgis_tree_pittsburg_services.list` · `GET /services` · passed 3/3 live tests, ~453 ms

List the map data services published by Tree Pittsburgh and the University of Vermont

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_tree_pittsburg_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### GSI Hot Spots WFL1 (Tree Pittsburgh and the University of Vermont)

`government.usgis_tree_pittsburg_top1.get` · `GET /services/GSI_Hot_Spots_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~126 ms

GSI Hot Spots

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
  "action": "government.usgis_tree_pittsburg_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ripple Map WFL1 (Tree Pittsburgh and the University of Vermont)

`government.usgis_tree_pittsburg_top2.get` · `GET /services/Ripple_Map_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~109 ms

Map of projects included in Ripple Plan, updated June 2026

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
  "action": "government.usgis_tree_pittsburg_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Tree Pittsburgh and the University …

`government.usgis_tree_pittsburg_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~39 ms

Get rows from any data layer published by Tree Pittsburgh and the University of Vermont

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"GSI_Hot_Spots_WFL1"` |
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
  "action": "government.usgis_tree_pittsburg_rows.get",
  "inputs": {
    "service": "GSI_Hot_Spots_WFL1",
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

## Not used

- `/services/WatershedBoundary_Clean/FeatureServer/0/query`: failed live test: site returned an error

