# U.S. Geological Survey - National Geospatial Program Office

Public records and map data published by U.S. Geological Survey - National Geospatial Program Office in the United States: SEMSWA Service Area, Historic Fills, Peak Flow Observation Points.

- **Category:** government
- **Website:** https://services3.arcgis.com/TCnvslgqrzhT2ZXG/arcgis/rest/services
- **API:** https://services3.arcgis.com/TCnvslgqrzhT2ZXG/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Geological Survey - National Geo…

`government.usgis_u_s_geological_services.list` · `GET /services` · passed 3/3 live tests, ~121 ms

List the map data services published by U.S. Geological Survey - National Geospatial Program Office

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

### SEMSWA Service Area (U.S. Geological Survey - National Geospatial Program Off…

`government.usgis_u_s_geological_top1.get` · `GET /services/SEMSWA_ServiceArea/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

Southeast Metro Stormwater Authority Boundary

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

### Peak Flow Observation Points (U.S. Geological Survey - National Geospatial Pr…

`government.usgis_u_s_geological_top3.get` · `GET /services/Peak_Flow_Observation_Points/FeatureServer/1/query` · passed 3/3 live tests, ~122 ms

Peak flow observations from the September 2013 Flood in Colorado.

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

### Get rows from any data layer published by U.S. Geological Survey - National G…

`government.usgis_u_s_geological_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

Get rows from any data layer published by U.S. Geological Survey - National Geospatial Program Office

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SEMSWA_ServiceArea"` |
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
    "service": "SEMSWA_ServiceArea",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/Historic_Fills/FeatureServer/0/query`: failed live test: site returned an error

