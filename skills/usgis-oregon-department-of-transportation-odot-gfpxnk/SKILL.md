# Oregon Department of Transportation (ODOT)

Public records and map data published by Oregon Department of Transportation (ODOT) in the United States: Oregon Railroads, ODOT1031 Wetland Delineation Base Layers, DEA WA Tracking Network Data WFL1.

- **Category:** government
- **Website:** https://services.arcgis.com/gfpXnknjcY6QHKhU/arcgis/rest/services
- **API:** https://services.arcgis.com/gfpXnknjcY6QHKhU/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Oregon Department of Transportation (…

`government.usgis_oregon_departm_services.list` · `GET /services` · passed 3/3 live tests, ~1422 ms

List the map data services published by Oregon Department of Transportation (ODOT)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_oregon_departm_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Oregon Railroads (Oregon Department of Transportation (ODOT))

`government.usgis_oregon_departm_top1.get` · `GET /services/railroads/FeatureServer/0/query` · passed 3/3 live tests, ~170 ms

This line layer shows railroads data from in Oregon State.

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
  "action": "government.usgis_oregon_departm_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ODOT1031 Wetland Delineation Base Layers (Oregon Department of Transportation…

`government.usgis_oregon_departm_top2.get` · `GET /services/ODOT1031_Wetland_Delineation_Base_Layers/FeatureServer/21/query` · passed 3/3 live tests, ~141 ms

ODOT1031 Wetland Delineation Base Layers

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
  "action": "government.usgis_oregon_departm_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DEA WA Tracking Network Data WFL1 (Oregon Department of Transportation (ODOT))

`government.usgis_oregon_departm_top3.get` · `GET /services/DEA_WA_Tracking_Network_Data_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~120 ms

DEA WA Tracking Network Data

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
  "action": "government.usgis_oregon_departm_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Oregon Department of Transportation…

`government.usgis_oregon_departm_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~63 ms

Get rows from any data layer published by Oregon Department of Transportation (ODOT)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"railroads"` |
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
  "action": "government.usgis_oregon_departm_rows.get",
  "inputs": {
    "service": "railroads",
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

