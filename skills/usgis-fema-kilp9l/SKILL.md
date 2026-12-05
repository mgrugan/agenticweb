# FEMA

Public records and map data published by FEMA in the United States: Shelter Tracking Public View, GIS Product Request Form, Health Regions Coalitions Counties.

- **Category:** government
- **Website:** https://services1.arcgis.com/kILp9lqGUeOhnDbI/arcgis/rest/services
- **API:** https://services1.arcgis.com/kILp9lqGUeOhnDbI/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by FEMA

`government.usgis_fema_kilp9l_services.list` · `GET /services` · passed 3/3 live tests, ~259 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_fema_kilp9l_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Shelter Tracking Public View (FEMA)

`government.usgis_fema_kilp9l_top1.get` · `GET /services/Shelter_Tracking_Public_View/FeatureServer/0/query` · passed 3/3 live tests, ~199 ms

Public view of Shelter Tracking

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
  "action": "government.usgis_fema_kilp9l_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Health Regions Coalitions Counties (FEMA)

`government.usgis_fema_kilp9l_top3.get` · `GET /services/Health_Regions_Coalitions_Counties/FeatureServer/2/query` · passed 3/3 live tests, ~111 ms

Tennessee Healthcare Coalitions and Public Health Regions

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
  "action": "government.usgis_fema_kilp9l_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by FEMA

`government.usgis_fema_kilp9l_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~76 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Shelter_Tracking_Public_View"` |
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
  "action": "government.usgis_fema_kilp9l_rows.get",
  "inputs": {
    "service": "Shelter_Tracking_Public_View",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/service_7309ea874a424715bc607ead84317f78/FeatureServer/0/query`: failed live test: site returned an error

