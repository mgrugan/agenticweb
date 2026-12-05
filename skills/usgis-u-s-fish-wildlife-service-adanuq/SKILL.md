# U.S. Fish & Wildlife Service

Public records and map data published by U.S. Fish & Wildlife Service in the United States: Freeman Nestboxes, eBird Chimney Swift Wi, JV8.

- **Category:** government
- **Website:** https://services2.arcgis.com/AdANuqkEYBjM0KGO/arcgis/rest/services
- **API:** https://services2.arcgis.com/AdANuqkEYBjM0KGO/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Fish & Wildlife Service

`government.usgis_u_s_fish_wildl_services.list` · `GET /services` · passed 3/3 live tests, ~849 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_fish_wildl_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Freeman Nestboxes (U.S. Fish & Wildlife Service)

`government.usgis_u_s_fish_wildl_top1.get` · `GET /services/Freeman_Nestboxes_WFL1/FeatureServer/3/query` · passed 3/3 live tests, ~363 ms

Nestboxes installed at the Freeman Center, part of Texas State University, in San Marcos.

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
  "action": "government.usgis_u_s_fish_wildl_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### EBird Chimney Swift Wi (U.S. Fish & Wildlife Service)

`government.usgis_u_s_fish_wildl_top2.get` · `GET /services/eBird_Chimney_Swift_Wi/FeatureServer/0/query` · passed 3/3 live tests, ~172 ms

Wisconsin Chimney Swift roosts recorded on ebird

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
  "action": "government.usgis_u_s_fish_wildl_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Fish & Wildlife Service

`government.usgis_u_s_fish_wildl_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~118 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Freeman_Nestboxes_WFL1"` |
| `layer` | yes | integer | `3` |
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
  "action": "government.usgis_u_s_fish_wildl_rows.get",
  "inputs": {
    "service": "Freeman_Nestboxes_WFL1",
    "layer": 3,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/JV8/FeatureServer/0/query`: failed live test: site returned an error

