# Leavenworth County GIS

Public records and map data published by Leavenworth County GIS in the United States: road centerline, Fire Districts, Kansas Senate Districts.

- **Category:** government
- **Website:** https://services9.arcgis.com/YvdlPN5z971EmeG3/arcgis/rest/services
- **API:** https://services9.arcgis.com/YvdlPN5z971EmeG3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Leavenworth County GIS

`government.usgis_leavenworth_co_services.list` · `GET /services` · passed 3/3 live tests, ~246 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_leavenworth_co_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Road centerline (Leavenworth County GIS)

`government.usgis_leavenworth_co_top1.get` · `GET /services/road_centerline/FeatureServer/0/query` · passed 3/3 live tests, ~122 ms

road centerline, published by Leavenworth County GIS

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
  "action": "government.usgis_leavenworth_co_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fire Districts (Leavenworth County GIS)

`government.usgis_leavenworth_co_top2.get` · `GET /services/Fire_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~94 ms

Fire Districts, published by Leavenworth County GIS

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
  "action": "government.usgis_leavenworth_co_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Leavenworth County GIS

`government.usgis_leavenworth_co_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~47 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"road_centerline"` |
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
  "action": "government.usgis_leavenworth_co_rows.get",
  "inputs": {
    "service": "road_centerline",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

## Not used

- `/services/Kansas_Senate_Districts/FeatureServer/0/query`: failed live test: site returned an error

