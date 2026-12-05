# Rockdale County GIS

Public records and map data published by Rockdale County GIS in the United States: Overlays, Conyers Boundary [ARCHIVED], Parcel Polygons working.

- **Category:** government
- **Website:** https://services.arcgis.com/Tbke9ca9DhtF4VIx/arcgis/rest/services
- **API:** https://services.arcgis.com/Tbke9ca9DhtF4VIx/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Rockdale County GIS

`government.usgis_rockdale_count_services.list` · `GET /services` · passed 3/3 live tests, ~309 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_rockdale_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Overlays (Rockdale County GIS)

`government.usgis_rockdale_count_top1.get` · `GET /services/Overlays/FeatureServer/0/query` · passed 3/3 live tests, ~189 ms

A set of overlay layers for Rockdale County, Georgia.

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
  "action": "government.usgis_rockdale_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Conyers Boundary [ARCHIVED] (Rockdale County GIS)

`government.usgis_rockdale_count_top2.get` · `GET /services/Conyers_Boundary2/FeatureServer/11/query` · passed 3/3 live tests, ~150 ms

City Limits of Conyers, Georgia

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
  "action": "government.usgis_rockdale_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcel Polygons working (Rockdale County GIS)

`government.usgis_rockdale_count_top3.get` · `GET /services/Parcel_Polygons_working/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

A working layer of Parcel Polygons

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
  "action": "government.usgis_rockdale_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Rockdale County GIS

`government.usgis_rockdale_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~91 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Overlays"` |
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
  "action": "government.usgis_rockdale_count_rows.get",
  "inputs": {
    "service": "Overlays",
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

