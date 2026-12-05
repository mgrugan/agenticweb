# UDOT - GIS

Public records and map data published by UDOT - GIS in the United States: UDOT Backcountry Closure Zones, Unified Plan 2023 Service, SnowPlow AVL Public.

- **Category:** government
- **Website:** https://services.arcgis.com/pA2nEVnB6tquxgOW/arcgis/rest/services
- **API:** https://services.arcgis.com/pA2nEVnB6tquxgOW/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by UDOT - GIS

`government.usgis_udot_gis_pa2ne_services.list` · `GET /services` · passed 3/3 live tests, ~2620 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_udot_gis_pa2ne_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### UDOT Backcountry Closure Zones (UDOT - GIS)

`government.usgis_udot_gis_pa2ne_top1.get` · `GET /services/UDOTAvalanche_Test/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

Avalanche closure zones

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
  "action": "government.usgis_udot_gis_pa2ne_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Unified Plan 2023 Service (UDOT - GIS)

`government.usgis_udot_gis_pa2ne_top2.get` · `GET /services/UP_2023_Service/FeatureServer/1/query` · passed 3/3 live tests, ~146 ms

This service contains highway, transit, and active transportation projects from MPO Regional Transportation Plans (RTP) and the UDOT rural Long Range Plan (LRP) for 2023.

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
  "action": "government.usgis_udot_gis_pa2ne_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SnowPlow AVL Public (UDOT - GIS)

`government.usgis_udot_gis_pa2ne_top3.get` · `GET /services/SnowPlow_AVL_Public/FeatureServer/0/query` · passed 3/3 live tests, ~113 ms

GPS tracking data of snow plows in Utah for monitoring and managing winter road maintenance operations.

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
  "action": "government.usgis_udot_gis_pa2ne_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by UDOT - GIS

`government.usgis_udot_gis_pa2ne_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~115 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"UDOTAvalanche_Test"` |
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
  "action": "government.usgis_udot_gis_pa2ne_rows.get",
  "inputs": {
    "service": "UDOTAvalanche_Test",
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

