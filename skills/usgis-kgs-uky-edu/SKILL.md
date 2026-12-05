# Kentucky Geological Survey

Public records and map data published by Kentucky Geological Survey in the United States: KYSinkholes, 24K Dominant Lithology, LiDAR Sinkholes.

- **Category:** government
- **Website:** https://kgs.uky.edu/arcgis/rest/services
- **API:** https://kgs.uky.edu/arcgis/rest
- **robots.txt:** 49 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Kentucky Geological Survey

`government.usgis_kgs_uky_services.list` · `GET /services` · passed 3/3 live tests, ~488 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_kgs_uky_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### KYSinkholes (Kentucky Geological Survey)

`government.usgis_kgs_uky_top1.get` · `GET /services/KYWater/KYSinkholes/MapServer/0/query` · passed 3/3 live tests, ~43 ms

KYSinkholes, published by Kentucky Geological Survey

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
  "action": "government.usgis_kgs_uky_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 24K Dominant Lithology (Kentucky Geological Survey)

`government.usgis_kgs_uky_top2.get` · `GET /services/KYGeo_WGS84/MapServer/0/query` · passed 3/3 live tests, ~471 ms

This feature layer is part of Kentucky Geological Survey (KGS) Data. This layer contains polygons representing the 1:24,000-scale geologic formations.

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
  "action": "government.usgis_kgs_uky_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LiDAR Sinkholes (Kentucky Geological Survey)

`government.usgis_kgs_uky_top3.get` · `GET /services/KYWater/LiDAR_Sinkholes/MapServer/0/query` · passed 3/3 live tests, ~45 ms

LiDAR Sinkholes, published by Kentucky Geological Survey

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
  "action": "government.usgis_kgs_uky_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://kgs.uky.edu.

