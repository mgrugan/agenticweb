# U.S. Geological Survey (USGS)

Public records and map data published by U.S. Geological Survey (USGS) in the United States: PAD-US Boundary Layers, USGS Recent Earthquakes (M2.5), Hydrologic Conditions 2016.

- **Category:** government
- **Website:** https://services.arcgis.com/v01gqwM5QqNysAAi/arcgis/rest/services
- **API:** https://services.arcgis.com/v01gqwM5QqNysAAi/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Geological Survey (USGS)

`government.usgis_u_s_geological_services.list` · `GET /services` · passed 3/3 live tests, ~5183 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_geological_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PAD-US Boundary Layers (U.S. Geological Survey (USGS))

`government.usgis_u_s_geological_top1.get` · `GET /services/AtB_Boundary_Layers/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

Various geographic extents for use in the PAD-US Explorer application.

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
  "action": "government.usgis_u_s_geological_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### USGS Recent Earthquakes (M2.5) (U.S. Geological Survey (USGS))

`government.usgis_u_s_geological_top2.get` · `GET /services/Recent_Earthquakes/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

Recent earthquake feature service from the USGS GeoJSON livefeed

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
  "action": "government.usgis_u_s_geological_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Hydrologic Conditions 2016 (U.S. Geological Survey (USGS))

`government.usgis_u_s_geological_top3.get` · `GET /services/Test_2016/FeatureServer/1/query` · passed 3/3 live tests, ~106 ms

Test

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
  "action": "government.usgis_u_s_geological_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Geological Survey (USGS)

`government.usgis_u_s_geological_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~39 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"AtB_Boundary_Layers"` |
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
  "action": "government.usgis_u_s_geological_rows.get",
  "inputs": {
    "service": "AtB_Boundary_Layers",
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

