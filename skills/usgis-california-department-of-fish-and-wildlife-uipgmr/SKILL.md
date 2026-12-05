# California Department of Fish and Wildlife

Public records and map data published by California Department of Fish and Wildlife in the United States: 2024 UOP Notification, Mile Markers.

- **Category:** government
- **Website:** https://services2.arcgis.com/UipGMR3ICqa7CzPN/arcgis/rest/services
- **API:** https://services2.arcgis.com/UipGMR3ICqa7CzPN/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California Department of Fish and Wil…

`government.usgis_california_dep_services.list` · `GET /services` · passed 3/3 live tests, ~252 ms

List the map data services published by California Department of Fish and Wildlife

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_california_dep_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 2024 UOP Notification (California Department of Fish and Wildlife)

`government.usgis_california_dep_top1.get` · `GET /services/2023_UOP_Notification/FeatureServer/1/query` · passed 3/3 live tests, ~148 ms

2024 UOP, Notification - San Bernardino BDF, BDU, BLM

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
  "action": "government.usgis_california_dep_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by California Department of Fish and W…

`government.usgis_california_dep_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~73 ms

Get rows from any data layer published by California Department of Fish and Wildlife

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"2023_UOP_Notification"` |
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
  "action": "government.usgis_california_dep_rows.get",
  "inputs": {
    "service": "2023_UOP_Notification",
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

## Not used

- `/services/MileMarkers/FeatureServer/0/query`: failed live test: site returned an error

