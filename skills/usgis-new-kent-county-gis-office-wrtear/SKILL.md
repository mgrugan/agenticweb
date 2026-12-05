# New Kent COunty GIS Office

Public records and map data published by New Kent COunty GIS Office in the United States: WaterSewer2024 WFL1, WaterSewerAGO, WaterSewerAGO2023.

- **Category:** government
- **Website:** https://services2.arcgis.com/wRTEaR3VIVeAhJdr/arcgis/rest/services
- **API:** https://services2.arcgis.com/wRTEaR3VIVeAhJdr/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by New Kent COunty GIS Office

`government.usgis_new_kent_count_services.list` · `GET /services` · passed 3/3 live tests, ~337 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_new_kent_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WaterSewer2024 WFL1 (New Kent COunty GIS Office)

`government.usgis_new_kent_count_top1.get` · `GET /services/WaterSewer2024_WFL1/FeatureServer/2/query` · passed 3/3 live tests, ~156 ms

WaterSewer2024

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
  "action": "government.usgis_new_kent_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WaterSewerAGO (New Kent COunty GIS Office)

`government.usgis_new_kent_count_top2.get` · `GET /services/WaterSewerAGO/FeatureServer/2/query` · passed 3/3 live tests, ~127 ms

Water and Sewer Layers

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
  "action": "government.usgis_new_kent_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WaterSewerAGO2023 (New Kent COunty GIS Office)

`government.usgis_new_kent_count_top3.get` · `GET /services/WaterSewerAGO2023/FeatureServer/2/query` · passed 3/3 live tests, ~143 ms

Water Sampling Sites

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
  "action": "government.usgis_new_kent_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by New Kent COunty GIS Office

`government.usgis_new_kent_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~63 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"WaterSewer2024_WFL1"` |
| `layer` | yes | integer | `2` |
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
  "action": "government.usgis_new_kent_count_rows.get",
  "inputs": {
    "service": "WaterSewer2024_WFL1",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

