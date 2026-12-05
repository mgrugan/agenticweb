# Flathead Electric GIS Department.

Public records and map data published by Flathead Electric GIS Department. in the United States: FEC System, Public Basic FEC System.

- **Category:** government
- **Website:** https://services2.arcgis.com/B3FuYHZpRXI3e6dB/arcgis/rest/services
- **API:** https://services2.arcgis.com/B3FuYHZpRXI3e6dB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Flathead Electric GIS Department

`government.usgis_flathead_elect_services.list` · `GET /services` · passed 3/3 live tests, ~195 ms

List the map data services published by Flathead Electric GIS Department.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_flathead_elect_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### FEC System (Flathead Electric GIS Department.)

`government.usgis_flathead_elect_top1.get` · `GET /services/FEC_System/FeatureServer/2/query` · passed 3/3 live tests, ~164 ms

FEC System for any AGOL application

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
  "action": "government.usgis_flathead_elect_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public Basic FEC System (Flathead Electric GIS Department.)

`government.usgis_flathead_elect_top2.get` · `GET /services/Public_Basic_FEC_System/FeatureServer/7/query` · passed 3/3 live tests, ~206 ms

Publicly available electrical grid information provided by Flathead Electric Cooperative in Kalispell Montana.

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
  "action": "government.usgis_flathead_elect_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Flathead Electric GIS Department

`government.usgis_flathead_elect_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

Get rows from any data layer published by Flathead Electric GIS Department.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"FEC_System"` |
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
  "action": "government.usgis_flathead_elect_rows.get",
  "inputs": {
    "service": "FEC_System",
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

