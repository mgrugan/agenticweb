# Idaho State Tax Commission

Public records and map data published by Idaho State Tax Commission in the United States: Map WFL1, Star New Map all Stations WFL1, District FI 20 ExportFeature1.

- **Category:** government
- **Website:** https://services5.arcgis.com/zlPCYMa2XFQgY6yK/arcgis/rest/services
- **API:** https://services5.arcgis.com/zlPCYMa2XFQgY6yK/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Idaho State Tax Commission

`government.usgis_idaho_state_ta_services.list` · `GET /services` · passed 3/3 live tests, ~262 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_idaho_state_ta_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Map WFL1 (Idaho State Tax Commission)

`government.usgis_idaho_state_ta_top1.get` · `GET /services/Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~86 ms

Map WFL1, published by Idaho State Tax Commission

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
  "action": "government.usgis_idaho_state_ta_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Star New Map all Stations WFL1 (Idaho State Tax Commission)

`government.usgis_idaho_state_ta_top2.get` · `GET /services/Star_New_Map_all_Stations_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~231 ms

Star New Map all Stations WFL1, published by Idaho State Tax Commission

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
  "action": "government.usgis_idaho_state_ta_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### District FI 20 ExportFeature1 (Idaho State Tax Commission)

`government.usgis_idaho_state_ta_top3.get` · `GET /services/District_FI_20_ExportFeature1/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

Fire taxing districts for the State of Idaho. Purpose is to assist counties in disseminating tax levies and determining taxation on parcels of land.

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
  "action": "government.usgis_idaho_state_ta_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Idaho State Tax Commission

`government.usgis_idaho_state_ta_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~49 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Map_WFL1"` |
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
  "action": "government.usgis_idaho_state_ta_rows.get",
  "inputs": {
    "service": "Map_WFL1",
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

