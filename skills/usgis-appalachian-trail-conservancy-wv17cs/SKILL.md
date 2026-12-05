# Appalachian Trail Conservancy

Public records and map data published by Appalachian Trail Conservancy in the United States: Dead Zone Map WFL1, Permian Basin Map WFL1, Water Markets Map WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/WV17CsYN645R5F62/arcgis/rest/services
- **API:** https://services1.arcgis.com/WV17CsYN645R5F62/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Appalachian Trail Conservancy

`government.usgis_appalachian_tr_services.list` · `GET /services` · passed 3/3 live tests, ~121 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_appalachian_tr_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Dead Zone Map WFL1 (Appalachian Trail Conservancy)

`government.usgis_appalachian_tr_top1.get` · `GET /services/Dead_Zone_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~433 ms

Dead Zone Map WFL1, published by Appalachian Trail Conservancy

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
  "action": "government.usgis_appalachian_tr_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Permian Basin Map WFL1 (Appalachian Trail Conservancy)

`government.usgis_appalachian_tr_top2.get` · `GET /services/Permian_Basin_Map_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~172 ms

Permian Basin Map WFL1, published by Appalachian Trail Conservancy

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
  "action": "government.usgis_appalachian_tr_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Water Markets Map WFL1 (Appalachian Trail Conservancy)

`government.usgis_appalachian_tr_top3.get` · `GET /services/Water_Markets_Map_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~253 ms

Water Markets Map WFL1, published by Appalachian Trail Conservancy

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
  "action": "government.usgis_appalachian_tr_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Appalachian Trail Conservancy

`government.usgis_appalachian_tr_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~195 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Dead_Zone_Map_WFL1"` |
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
  "action": "government.usgis_appalachian_tr_rows.get",
  "inputs": {
    "service": "Dead_Zone_Map_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

