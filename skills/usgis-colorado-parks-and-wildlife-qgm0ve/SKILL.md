# Colorado Parks and Wildlife

Public records and map data published by Colorado Parks and Wildlife in the United States: 415030 Buda CELs, 407343 BikeTrails CO 2019 15miHighPoint, 407343 CensusTract OpportunityZones 2018 15miHighPoint.

- **Category:** government
- **Website:** https://services5.arcgis.com/QGM0VeSNqhUanPGN/arcgis/rest/services
- **API:** https://services5.arcgis.com/QGM0VeSNqhUanPGN/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Colorado Parks and Wildlife

`government.usgis_colorado_parks_services.list` · `GET /services` · passed 3/3 live tests, ~800 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_colorado_parks_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 415030 Buda CELs (Colorado Parks and Wildlife)

`government.usgis_colorado_parks_top1.get` · `GET /services/415030_Buda_CELs/FeatureServer/1/query` · passed 3/3 live tests, ~94 ms

415030 Buda CELs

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
  "action": "government.usgis_colorado_parks_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 407343 BikeTrails CO 2019 15miHighPoint (Colorado Parks and Wildlife)

`government.usgis_colorado_parks_top2.get` · `GET /services/407343_BikeTrails_CO_2019_15miHighPoint/FeatureServer/8/query` · passed 3/3 live tests, ~102 ms

The purpose of this layer is to inventory and track the line feature locations of recreational trails in Colorado.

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
  "action": "government.usgis_colorado_parks_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 407343 CensusTract OpportunityZones 2018 15miHighPoint (Colorado Parks and Wi…

`government.usgis_colorado_parks_top3.get` · `GET /services/407343_CensusTract_OpportunityZones_2018_15miHighPoint/FeatureServer/6/query` · passed 3/3 live tests, ~102 ms

Opportunity Zones from 2018 within 15 miles of HighPoint (original request 382067)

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
  "action": "government.usgis_colorado_parks_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Colorado Parks and Wildlife

`government.usgis_colorado_parks_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~41 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"415030_Buda_CELs"` |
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
  "action": "government.usgis_colorado_parks_rows.get",
  "inputs": {
    "service": "415030_Buda_CELs",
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

