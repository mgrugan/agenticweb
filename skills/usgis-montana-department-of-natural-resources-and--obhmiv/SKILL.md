# Montana Department of Natural Resources and Conservation

Public records and map data published by Montana Department of Natural Resources and Conservation in the United States: Central Valley Fire Station District Boundaries, CVFD Stations, 5 Mile Travel Area Parcels.

- **Category:** government
- **Website:** https://services6.arcgis.com/oBhmivQFx6McP1s3/arcgis/rest/services
- **API:** https://services6.arcgis.com/oBhmivQFx6McP1s3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Montana Department of Natural Resourc…

`government.usgis_montana_depart_services.list` · `GET /services` · passed 3/3 live tests, ~118 ms

List the map data services published by Montana Department of Natural Resources and Conservation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_montana_depart_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Central Valley Fire Station District Boundaries (Montana Department of Natura…

`government.usgis_montana_depart_top1.get` · `GET /services/Central_Valley_Fire_Station_District_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

Fire Station Boundaries: Polygon boundaries representing fire station districts served by Central Valley Fire Department in Central Valley, Montana.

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
  "action": "government.usgis_montana_depart_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CVFD Stations (Montana Department of Natural Resources and Conservation)

`government.usgis_montana_depart_top2.get` · `GET /services/CVFD_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

Point locations representing fire stations serving Central Valley, Montana, used to support community risk analysis and service delivery planning.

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
  "action": "government.usgis_montana_depart_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 5 Mile Travel Area Parcels (Montana Department of Natural Resources and Conse…

`government.usgis_montana_depart_top3.get` · `GET /services/5_Mile_Travel_Area_Parcels/FeatureServer/1/query` · passed 3/3 live tests, ~130 ms

5 Mile Travel Area Parcels, published by Montana Department of Natural Resources and Conservation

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
  "action": "government.usgis_montana_depart_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Montana Department of Natural Resou…

`government.usgis_montana_depart_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~57 ms

Get rows from any data layer published by Montana Department of Natural Resources and Conservation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Central_Valley_Fire_Station_District_Boundaries"` |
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
  "action": "government.usgis_montana_depart_rows.get",
  "inputs": {
    "service": "Central_Valley_Fire_Station_District_Boundaries",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

