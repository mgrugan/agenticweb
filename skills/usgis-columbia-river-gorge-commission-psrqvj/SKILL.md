# Columbia River Gorge Commission

Public records and map data published by Columbia River Gorge Commission in the United States: CRGC EPL, Landuse Designations: Depricated, Significant Natural Areas.

- **Category:** government
- **Website:** https://services8.arcgis.com/PsRQvjiKhzBVQV7V/arcgis/rest/services
- **API:** https://services8.arcgis.com/PsRQvjiKhzBVQV7V/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Columbia River Gorge Commission

`government.usgis_columbia_river_services.list` · `GET /services` · passed 3/3 live tests, ~141 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_columbia_river_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CRGC EPL (Columbia River Gorge Commission)

`government.usgis_columbia_river_top1.get` · `GET /services/CRGC_EPL/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

Feature Service used for EP&L map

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
  "action": "government.usgis_columbia_river_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Landuse Designations: Depricated (Columbia River Gorge Commission)

`government.usgis_columbia_river_top2.get` · `GET /services/Landuse_Designations/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

Old Landuse designations (zoning) layer in the Columbia River Gorge National Scenic Area. Use only for reference to compare to new Landuse Designations feature layer (ID: ebf3851f60054b3eabc93f756ba5f677)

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
  "action": "government.usgis_columbia_river_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Significant Natural Areas (Columbia River Gorge Commission)

`government.usgis_columbia_river_top3.get` · `GET /services/SigNatAreas/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

Significant Natural Areas in the Columbia River Gorge National Scenic Area.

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
  "action": "government.usgis_columbia_river_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Columbia River Gorge Commission

`government.usgis_columbia_river_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CRGC_EPL"` |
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
  "action": "government.usgis_columbia_river_rows.get",
  "inputs": {
    "service": "CRGC_EPL",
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

