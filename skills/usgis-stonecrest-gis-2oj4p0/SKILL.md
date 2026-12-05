# Stonecrest GIS

Public records and map data published by Stonecrest GIS in the United States: City Council view, Overlay Zoning view, Truck Routes view.

- **Category:** government
- **Website:** https://services8.arcgis.com/2Oj4p0oK7rnTYNHA/arcgis/rest/services
- **API:** https://services8.arcgis.com/2Oj4p0oK7rnTYNHA/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Stonecrest GIS

`government.usgis_stonecrest_gis_services.list` · `GET /services` · passed 3/3 live tests, ~215 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_stonecrest_gis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Council view (Stonecrest GIS)

`government.usgis_stonecrest_gis_top1.get` · `GET /services/City_Council_view/FeatureServer/0/query` · passed 3/3 live tests, ~74 ms

City Council districts for Stonecrest, Georgia.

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
  "action": "government.usgis_stonecrest_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Overlay Zoning view (Stonecrest GIS)

`government.usgis_stonecrest_gis_top2.get` · `GET /services/Overlay_Zoning_view/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

Overlay Zoning for Stonecrest, Georgia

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
  "action": "government.usgis_stonecrest_gis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Truck Routes view (Stonecrest GIS)

`government.usgis_stonecrest_gis_top3.get` · `GET /services/Truck_Routes_view/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

Truck routes of DeKalb County, Georgia.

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
  "action": "government.usgis_stonecrest_gis_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Stonecrest GIS

`government.usgis_stonecrest_gis_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"City_Council_view"` |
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
  "action": "government.usgis_stonecrest_gis_rows.get",
  "inputs": {
    "service": "City_Council_view",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

