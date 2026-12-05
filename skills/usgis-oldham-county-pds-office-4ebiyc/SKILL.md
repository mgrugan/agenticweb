# Oldham County PDS office

Public records and map data published by Oldham County PDS office in the United States: OldhamCoBoundary, Subdivisions, Contour.

- **Category:** government
- **Website:** https://services5.arcgis.com/4eBIYcSR3sVL9y0D/arcgis/rest/services
- **API:** https://services5.arcgis.com/4eBIYcSR3sVL9y0D/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Oldham County PDS office

`government.usgis_oldham_county_services.list` · `GET /services` · passed 3/3 live tests, ~249 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_oldham_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### OldhamCoBoundary (Oldham County PDS office)

`government.usgis_oldham_county_top1.get` · `GET /services/OldhamCoBoundary/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

Oldham County Boundary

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
  "action": "government.usgis_oldham_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Subdivisions (Oldham County PDS office)

`government.usgis_oldham_county_top2.get` · `GET /services/Subdivisions/FeatureServer/0/query` · passed 3/3 live tests, ~53 ms

Subdivision Layer for Oldham County KY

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
  "action": "government.usgis_oldham_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Contour (Oldham County PDS office)

`government.usgis_oldham_county_top3.get` · `GET /services/Contour/FeatureServer/0/query` · passed 3/3 live tests, ~52 ms

Contours from 2016 LiDAR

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
  "action": "government.usgis_oldham_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Oldham County PDS office

`government.usgis_oldham_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~40 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"OldhamCoBoundary"` |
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
  "action": "government.usgis_oldham_county_rows.get",
  "inputs": {
    "service": "OldhamCoBoundary",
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

