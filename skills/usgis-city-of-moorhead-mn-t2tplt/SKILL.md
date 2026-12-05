# City of Moorhead MN

Public records and map data published by City of Moorhead MN in the United States: RoadClosures public, Moorhead MN Cadastral AGOL, FloodPlan AGOL view.

- **Category:** government
- **Website:** https://services.arcgis.com/t2tplTEKxuL7eSvF/arcgis/rest/services
- **API:** https://services.arcgis.com/t2tplTEKxuL7eSvF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Moorhead MN

`government.usgis_city_of_moorhe_services.list` · `GET /services` · passed 3/3 live tests, ~364 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_moorhe_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### RoadClosures public (City of Moorhead MN)

`government.usgis_city_of_moorhe_top1.get` · `GET /services/RoadClosures_public_17b4e1427de74929ae2d72a0882ea16f/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

A public feature layer view used to share current, planned, and past road blocks, closures, and detour routes.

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
  "action": "government.usgis_city_of_moorhe_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Moorhead MN Cadastral AGOL (City of Moorhead MN)

`government.usgis_city_of_moorhe_top2.get` · `GET /services/Cadastral_AGOL/FeatureServer/3/query` · passed 3/3 live tests, ~179 ms

City of Moorhead Cadastral Data for use in ArcGIS Online.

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
  "action": "government.usgis_city_of_moorhe_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FloodPlan AGOL view (City of Moorhead MN)

`government.usgis_city_of_moorhe_top3.get` · `GET /services/FloodPlan_AGOL_view/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

City of Moorhead Flood Plan dataset for reference purposes only. VIEW LAYER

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
  "action": "government.usgis_city_of_moorhe_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Moorhead MN

`government.usgis_city_of_moorhe_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~91 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"RoadClosures_public_17b4e1427de74929ae2d72a0882ea16f"` |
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
  "action": "government.usgis_city_of_moorhe_rows.get",
  "inputs": {
    "service": "RoadClosures_public_17b4e1427de74929ae2d72a0882ea16f",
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

