# The Freshwater Trust

Public records and map data published by The Freshwater Trust in the United States: Blue Forest WFL1, CO WQT Cache la Poudre WFL1, Tillamook Wetlands.

- **Category:** government
- **Website:** https://services1.arcgis.com/AZDJPberyQGWzLFN/arcgis/rest/services
- **API:** https://services1.arcgis.com/AZDJPberyQGWzLFN/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by The Freshwater Trust

`government.usgis_the_freshwater_services.list` · `GET /services` · passed 3/3 live tests, ~208 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_the_freshwater_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Blue Forest WFL1 (The Freshwater Trust)

`government.usgis_the_freshwater_top1.get` · `GET /services/Blue_Forest_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~129 ms

Blue Forest Web Map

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
  "action": "government.usgis_the_freshwater_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CO WQT Cache la Poudre WFL1 (The Freshwater Trust)

`government.usgis_the_freshwater_top2.get` · `GET /services/CO_WQT__Cache_la_Poudre_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~129 ms

Colorado Water Trading Map: Cache la Poudre. Intended for Internal TFT use. Links to data can be given upon request.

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
  "action": "government.usgis_the_freshwater_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tillamook Wetlands (The Freshwater Trust)

`government.usgis_the_freshwater_top3.get` · `GET /services/Tillamook_Wetlands/FeatureServer/0/query` · passed 3/3 live tests, ~159 ms

Tillamook Wetlands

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
  "action": "government.usgis_the_freshwater_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by The Freshwater Trust

`government.usgis_the_freshwater_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~60 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Blue_Forest_WFL1"` |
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
  "action": "government.usgis_the_freshwater_rows.get",
  "inputs": {
    "service": "Blue_Forest_WFL1",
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

