# Visualize KC: Kansas City's Visual History

Public records and map data published by Visualize KC: Kansas City's Visual History in the United States: KCVH Points 5 0, KCVH Bird Points 3 8, KCVH Points 4 0.

- **Category:** government
- **Website:** https://services5.arcgis.com/nGxsGFNkWQ2D9fbT/arcgis/rest/services
- **API:** https://services5.arcgis.com/nGxsGFNkWQ2D9fbT/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Visualize KC: Kansas City's Visual Hi…

`government.usgis_visualize_kc_k_services.list` · `GET /services` · passed 3/3 live tests, ~854 ms

List the map data services published by Visualize KC: Kansas City's Visual History

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_visualize_kc_k_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### KCVH Points 5 0 (Visualize KC: Kansas City's Visual History)

`government.usgis_visualize_kc_k_top1.get` · `GET /services/KCVH_Points_5_0/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

Pins showing the points of view for images on Visualize KC: Kansas City's Visual History (visualizekc.org).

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
  "action": "government.usgis_visualize_kc_k_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### KCVH Bird Points 3 8 (Visualize KC: Kansas City's Visual History)

`government.usgis_visualize_kc_k_top2.get` · `GET /services/KCVH_Bird_Points_3_8/FeatureServer/0/query` · passed 3/3 live tests, ~153 ms

Pins showing the points of view for images on Visualize KC: Kansas City's Visual History (visualizekc.org).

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
  "action": "government.usgis_visualize_kc_k_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### KCVH Points 4 0 (Visualize KC: Kansas City's Visual History)

`government.usgis_visualize_kc_k_top3.get` · `GET /services/KCVH_Points_4_0/FeatureServer/0/query` · passed 3/3 live tests, ~167 ms

Pins showing the points of view for images on Visualize KC: Kansas City's Visual History (visualizekc.org).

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
  "action": "government.usgis_visualize_kc_k_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Visualize KC: Kansas City's Visual …

`government.usgis_visualize_kc_k_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

Get rows from any data layer published by Visualize KC: Kansas City's Visual History

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"KCVH_Points_5_0"` |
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
  "action": "government.usgis_visualize_kc_k_rows.get",
  "inputs": {
    "service": "KCVH_Points_5_0",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

