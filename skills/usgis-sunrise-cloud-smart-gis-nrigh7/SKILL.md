# Sunrise Cloud SMART GIS®

Public records and map data published by Sunrise Cloud SMART GIS® in the United States: Sewer System - Viewer, Storm Water System - Viewer, Zoning Districts - Viewer.

- **Category:** government
- **Website:** https://services7.arcgis.com/NRiGh7naXuXQFn3K/arcgis/rest/services
- **API:** https://services7.arcgis.com/NRiGh7naXuXQFn3K/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Sunrise Cloud SMART GIS®

`government.usgis_sunrise_cloud_services.list` · `GET /services` · passed 3/3 live tests, ~164 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_sunrise_cloud_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Sewer System - Viewer (Sunrise Cloud SMART GIS®)

`government.usgis_sunrise_cloud_top1.get` · `GET /services/SantaClara_SewerSystem_Public/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

A service for the Santa Clara Sewer System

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
  "action": "government.usgis_sunrise_cloud_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Storm Water System - Viewer (Sunrise Cloud SMART GIS®)

`government.usgis_sunrise_cloud_top2.get` · `GET /services/SantaClara_StormWaterSystem_Public/FeatureServer/0/query` · passed 3/3 live tests, ~85 ms

A service for the Santa Clara Stormwater System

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
  "action": "government.usgis_sunrise_cloud_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Zoning Districts - Viewer (Sunrise Cloud SMART GIS®)

`government.usgis_sunrise_cloud_top3.get` · `GET /services/SantaClara_ZoningDistricts_Public/FeatureServer/1/query` · passed 3/3 live tests, ~107 ms

A service for the Santa Clara Zoning Districts for editing purposes only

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
  "action": "government.usgis_sunrise_cloud_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Sunrise Cloud SMART GIS®

`government.usgis_sunrise_cloud_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~5 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SantaClara_SewerSystem_Public"` |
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
  "action": "government.usgis_sunrise_cloud_rows.get",
  "inputs": {
    "service": "SantaClara_SewerSystem_Public",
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

