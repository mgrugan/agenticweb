# Utah Transit Authority

Public records and map data published by Utah Transit Authority in the United States: Roundabout Meeting 2 WFL1, Roundabout Intersection Review WFL1, Roundabout Ranking Final WFL1.

- **Category:** government
- **Website:** https://services5.arcgis.com/68f18PuBXUNoTrSW/arcgis/rest/services
- **API:** https://services5.arcgis.com/68f18PuBXUNoTrSW/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Utah Transit Authority

`government.usgis_utah_transit_a_services.list` · `GET /services` · passed 3/3 live tests, ~987 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_utah_transit_a_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Roundabout Meeting 2 WFL1 (Utah Transit Authority)

`government.usgis_utah_transit_a_top1.get` · `GET /services/Roundabout_Meeting_2_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~154 ms

Filtering and Weighting Results for Version 1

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
  "action": "government.usgis_utah_transit_a_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Roundabout Intersection Review WFL1 (Utah Transit Authority)

`government.usgis_utah_transit_a_top2.get` · `GET /services/Roundabout_Intersection_Review_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~118 ms

Map of intersection to review with UDOT Regions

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
  "action": "government.usgis_utah_transit_a_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Roundabout Ranking Final WFL1 (Utah Transit Authority)

`government.usgis_utah_transit_a_top3.get` · `GET /services/Roundabout_Ranking_Final_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~207 ms

Map of scored and top ranked intersections for possible roundabout location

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
  "action": "government.usgis_utah_transit_a_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Utah Transit Authority

`government.usgis_utah_transit_a_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Roundabout_Meeting_2_WFL1"` |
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
  "action": "government.usgis_utah_transit_a_rows.get",
  "inputs": {
    "service": "Roundabout_Meeting_2_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

