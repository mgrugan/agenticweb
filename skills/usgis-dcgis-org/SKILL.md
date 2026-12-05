# DCGIS

Public records and map data published by DCGIS in the United States: 2016 Building Footprints, Flood Fringe.

- **Category:** government
- **Website:** https://dcgis.org/server/rest/services
- **API:** https://dcgis.org/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by DCGIS

`government.usgis_dcgis_services.list` · `GET /services` · passed 3/3 live tests, ~431 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dcgis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 2016 Building Footprints (DCGIS)

`government.usgis_dcgis_top1.get` · `GET /services/Hosted/2016_Building_Footprints/FeatureServer/0/query` · passed 3/3 live tests, ~717 ms

This data was created by DCGIS using December 2016 LiDAR data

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
  "action": "government.usgis_dcgis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Flood Fringe (DCGIS)

`government.usgis_dcgis_top2.get` · `GET /services/Hosted/FEMA_Flood_Maps/FeatureServer/0/query` · passed 3/3 live tests, ~455 ms

The flood fringe is the area of a floodplain that lies outside the designated regulatory floodway and has different regulations and management practices from the floodway. The flood fringe data source is FEMA's National Flood Hazard Layer (NFHL), which represents the effective March 25, 2025, FEMA F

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
  "action": "government.usgis_dcgis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://dcgis.org.

