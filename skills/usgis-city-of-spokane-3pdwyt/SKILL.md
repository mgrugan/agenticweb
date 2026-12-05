# City of Spokane

Public records and map data published by City of Spokane in the United States: BikeLTS WM, FireStationMaps WFL1, PedestrianSafetyData WM.

- **Category:** government
- **Website:** https://services.arcgis.com/3PDwyTturHqnGCu0/arcgis/rest/services
- **API:** https://services.arcgis.com/3PDwyTturHqnGCu0/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Spokane

`government.usgis_city_of_spokan_services.list` · `GET /services` · passed 3/3 live tests, ~340 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_spokan_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### BikeLTS WM (City of Spokane)

`government.usgis_city_of_spokan_top1.get` · `GET /services/BikeLTS_WM/FeatureServer/0/query` · passed 3/3 live tests, ~164 ms

City of Spokane Bicycle Level of Traffic Stress (LTS) analysis for its road network.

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
  "action": "government.usgis_city_of_spokan_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FireStationMaps WFL1 (City of Spokane)

`government.usgis_city_of_spokan_top2.get` · `GET /services/FireStationMaps_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~262 ms

A map highlighting the main features in each Fire Station Response Area.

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
  "action": "government.usgis_city_of_spokan_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PedestrianSafetyData WM (City of Spokane)

`government.usgis_city_of_spokan_top3.get` · `GET /services/PedestrianSafetyData_WM/FeatureServer/0/query` · passed 3/3 live tests, ~153 ms

Pedestrian safety related data layers using WSDOT crash data (2014-2018).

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
  "action": "government.usgis_city_of_spokan_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Spokane

`government.usgis_city_of_spokan_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~83 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"BikeLTS_WM"` |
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
  "action": "government.usgis_city_of_spokan_rows.get",
  "inputs": {
    "service": "BikeLTS_WM",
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

