# WeGo Public Transit Service Quality and Service Planning Departments

Public records and map data published by WeGo Public Transit Service Quality and Service Planning Departments in the United States: WeGo Transit Stops and Routes, WeGo Public Transit Stops and Routes.

- **Category:** government
- **Website:** https://services7.arcgis.com/EGmB20G57rbr4fjI/arcgis/rest/services
- **API:** https://services7.arcgis.com/EGmB20G57rbr4fjI/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by WeGo Public Transit Service Quality a…

`government.usgis_wego_public_tr_services.list` · `GET /services` · passed 3/3 live tests, ~974 ms

List the map data services published by WeGo Public Transit Service Quality and Service Planning Departments

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wego_public_tr_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WeGo Transit Stops and Routes (WeGo Public Transit Service Quality and Servic…

`government.usgis_wego_public_tr_top1.get` · `GET /services/WeGo_Transit_Stops_and_Routes/FeatureServer/0/query` · passed 3/3 live tests, ~100 ms

This GIS dataset includes the stops and routes serviced by the Metropolitan Transit Authority of Nashville, Davidson County (MTA) and the Regional Transportation Authority of Middle Tennessee (RTA) operated by WeGo Public Transit, including the WeGo Star Commuter Rail.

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
  "action": "government.usgis_wego_public_tr_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WeGo Public Transit Stops and Routes (WeGo Public Transit Service Quality and…

`government.usgis_wego_public_tr_top2.get` · `GET /services/WeGo_Public_Transit_Database_View_Test/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

This feature service contains attribute information for WeGo Public Transit service - including routes and stops.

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
  "action": "government.usgis_wego_public_tr_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by WeGo Public Transit Service Quality…

`government.usgis_wego_public_tr_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~694 ms

Get rows from any data layer published by WeGo Public Transit Service Quality and Service Planning Departments

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"WeGo_Transit_Stops_and_Routes"` |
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
  "action": "government.usgis_wego_public_tr_rows.get",
  "inputs": {
    "service": "WeGo_Transit_Stops_and_Routes",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

