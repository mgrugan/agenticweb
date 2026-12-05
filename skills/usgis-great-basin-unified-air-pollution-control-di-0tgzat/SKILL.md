# Great Basin Unified Air Pollution Control District

Public records and map data published by Great Basin Unified Air Pollution Control District in the United States: GBUAPCD DustControlAreas, GBUAPCD 2017SmokeEvents.

- **Category:** government
- **Website:** https://services8.arcgis.com/0TgZAtU5omizWGob/arcgis/rest/services
- **API:** https://services8.arcgis.com/0TgZAtU5omizWGob/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Great Basin Unified Air Pollution Con…

`government.usgis_great_basin_un_services.list` · `GET /services` · passed 3/3 live tests, ~123 ms

List the map data services published by Great Basin Unified Air Pollution Control District

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_great_basin_un_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### GBUAPCD DustControlAreas (Great Basin Unified Air Pollution Control District)

`government.usgis_great_basin_un_top1.get` · `GET /services/GBUAPCD_DustControlAreas/FeatureServer/0/query` · passed 3/3 live tests, ~83 ms

Great Basin Unified Air Pollution Control District Dust Control Areas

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
  "action": "government.usgis_great_basin_un_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GBUAPCD 2017SmokeEvents (Great Basin Unified Air Pollution Control District)

`government.usgis_great_basin_un_top2.get` · `GET /services/GBUAPCDFireMap/FeatureServer/0/query` · passed 3/3 live tests, ~197 ms

Shows air quality impacts from fires near Alpine, Mono and Inyo Counties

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
  "action": "government.usgis_great_basin_un_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Great Basin Unified Air Pollution C…

`government.usgis_great_basin_un_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

Get rows from any data layer published by Great Basin Unified Air Pollution Control District

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"GBUAPCD_DustControlAreas"` |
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
  "action": "government.usgis_great_basin_un_rows.get",
  "inputs": {
    "service": "GBUAPCD_DustControlAreas",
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

