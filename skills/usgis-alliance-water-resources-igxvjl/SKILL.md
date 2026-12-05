# Alliance Water Resources

Public records and map data published by Alliance Water Resources in the United States: Cape Restaurants, Boundaries Dataset.

- **Category:** government
- **Website:** https://services3.arcgis.com/iGXvjlKTUcBWNV3d/arcgis/rest/services
- **API:** https://services3.arcgis.com/iGXvjlKTUcBWNV3d/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Alliance Water Resources

`government.usgis_alliance_water_services.list` · `GET /services` · passed 3/3 live tests, ~116 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_alliance_water_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Cape Restaurants (Alliance Water Resources)

`government.usgis_alliance_water_top1.get` · `GET /services/Cape_Restaurants/FeatureServer/0/query` · passed 3/3 live tests, ~203 ms

City of Cape Giradeau Restaurants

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
  "action": "government.usgis_alliance_water_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Boundaries Dataset (Alliance Water Resources)

`government.usgis_alliance_water_top2.get` · `GET /services/Boundaries_Dataset/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

Layers from the Boundaries Dataset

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
  "action": "government.usgis_alliance_water_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Alliance Water Resources

`government.usgis_alliance_water_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~148 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Cape_Restaurants"` |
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
  "action": "government.usgis_alliance_water_rows.get",
  "inputs": {
    "service": "Cape_Restaurants",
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

