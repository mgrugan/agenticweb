# Charlotte Area Transit System

Public records and map data published by Charlotte Area Transit System in the United States: huntersville zoning current, huntersville overlays current, Map WFL1.

- **Category:** government
- **Website:** https://services7.arcgis.com/CADYoH7VVBN3BQHU/arcgis/rest/services
- **API:** https://services7.arcgis.com/CADYoH7VVBN3BQHU/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Charlotte Area Transit System

`government.usgis_charlotte_area_services.list` · `GET /services` · passed 3/3 live tests, ~341 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_charlotte_area_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Huntersville zoning current (Charlotte Area Transit System)

`government.usgis_charlotte_area_top1.get` · `GET /services/huntersville_zoning_current/FeatureServer/0/query` · passed 3/3 live tests, ~52 ms

huntersville zoning current, published by Charlotte Area Transit System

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
  "action": "government.usgis_charlotte_area_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Huntersville overlays current (Charlotte Area Transit System)

`government.usgis_charlotte_area_top2.get` · `GET /services/huntersville_overlays_current/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

huntersville overlays current, published by Charlotte Area Transit System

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
  "action": "government.usgis_charlotte_area_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Map WFL1 (Charlotte Area Transit System)

`government.usgis_charlotte_area_top3.get` · `GET /services/Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

First draft version of Downtown Mapping Project from Stewart.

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
  "action": "government.usgis_charlotte_area_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Charlotte Area Transit System

`government.usgis_charlotte_area_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"huntersville_zoning_current"` |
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
  "action": "government.usgis_charlotte_area_rows.get",
  "inputs": {
    "service": "huntersville_zoning_current",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

