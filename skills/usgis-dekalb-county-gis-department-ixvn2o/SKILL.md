# DeKalb County GIS Department

Public records and map data published by DeKalb County GIS Department in the United States: Basemap Layers, Two Foot Contours, DeKalb County Sidewalk Line Network.

- **Category:** government
- **Website:** https://services2.arcgis.com/IxVN2oUE9EYLSnPE/arcgis/rest/services
- **API:** https://services2.arcgis.com/IxVN2oUE9EYLSnPE/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by DeKalb County GIS Department

`government.usgis_dekalb_county_services.list` · `GET /services` · passed 3/3 live tests, ~2758 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dekalb_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Basemap Layers (DeKalb County GIS Department)

`government.usgis_dekalb_county_top1.get` · `GET /services/Basemap/FeatureServer/1/query` · passed 3/3 live tests, ~101 ms

Basemap Layers for WAV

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
  "action": "government.usgis_dekalb_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Two Foot Contours (DeKalb County GIS Department)

`government.usgis_dekalb_county_top2.get` · `GET /services/Two_Foot_Contours/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

Detailed two-foot interval contour lines created from 2024 lidar data providing elevation information for DeKalb County.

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
  "action": "government.usgis_dekalb_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DeKalb County Sidewalk Line Network (DeKalb County GIS Department)

`government.usgis_dekalb_county_top3.get` · `GET /services/Sidewalk_Line/FeatureServer/83/query` · passed 3/3 live tests, ~148 ms

This feature layer provides spatial data on public sidewalk lines in DeKalb County, Georgia. It supports urban planning, pedestrian infrastructure development, and accessibility analysis.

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
  "action": "government.usgis_dekalb_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by DeKalb County GIS Department

`government.usgis_dekalb_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~56 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Basemap"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_dekalb_county_rows.get",
  "inputs": {
    "service": "Basemap",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

