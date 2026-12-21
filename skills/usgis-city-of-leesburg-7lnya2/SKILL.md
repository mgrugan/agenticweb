# City of Leesburg

Public records and map data published by City of Leesburg in the United States: City Limits Hosted, SolidWasteZones, Zoning Hosted.

- **Category:** government
- **Website:** https://services1.arcgis.com/7LNyA2emK1umjjot/arcgis/rest/services
- **API:** https://services1.arcgis.com/7LNyA2emK1umjjot/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Leesburg

`government.usgis_city_of_leesbu_services.list` · `GET /services` · passed 3/3 live tests, ~152 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_leesbu_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Limits Hosted (City of Leesburg)

`government.usgis_city_of_leesbu_top1.get` · `GET /services/City_Limits_Hosted/FeatureServer/0/query` · passed 3/3 live tests, ~59 ms

This layer allows users to accurately identify and represent areas of Lake County serviced by municipal interests.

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
  "action": "government.usgis_city_of_leesbu_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SolidWasteZones (City of Leesburg)

`government.usgis_city_of_leesbu_top2.get` · `GET /services/SolidWasteZones/FeatureServer/4/query` · passed 3/3 live tests, ~49 ms

solid waste zones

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
  "action": "government.usgis_city_of_leesbu_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Zoning Hosted (City of Leesburg)

`government.usgis_city_of_leesbu_top3.get` · `GET /services/Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

These zoning districts were established in order to implement the Lake County Comprehensive Plan and the Land Development Regulations. This does NOT include incorporated areas.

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
  "action": "government.usgis_city_of_leesbu_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Leesburg

`government.usgis_city_of_leesbu_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~10 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"City_Limits_Hosted"` |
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
  "action": "government.usgis_city_of_leesbu_rows.get",
  "inputs": {
    "service": "City_Limits_Hosted",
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

