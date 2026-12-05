# City of Chelsea

Public records and map data published by City of Chelsea in the United States: City of Chelsea Map Layers, MasterPoints 20240415, Chelsea Bluebikes Expansion Map WFL1.

- **Category:** government
- **Website:** https://services9.arcgis.com/diuwWhOq89A0FdTw/arcgis/rest/services
- **API:** https://services9.arcgis.com/diuwWhOq89A0FdTw/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Chelsea

`government.usgis_city_of_chelse_services.list` · `GET /services` · passed 3/3 live tests, ~138 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_chelse_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City of Chelsea Map Layers (City of Chelsea)

`government.usgis_city_of_chelse_top1.get` · `GET /services/City_of_Chelsea_Map_Layers/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

This feature service contains layers maintained by the City of Chelsea and used for the Chelsea Maps web application.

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
  "action": "government.usgis_city_of_chelse_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MasterPoints 20240415 (City of Chelsea)

`government.usgis_city_of_chelse_top2.get` · `GET /services/MasterPoints_20240415/FeatureServer/2/query` · passed 3/3 live tests, ~232 ms

Master location points for lead service line replacement for Field Maps application, published April 15. 5 fields are left as 'future' for potential future use without problems editing schema once published.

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
  "action": "government.usgis_city_of_chelse_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Chelsea Bluebikes Expansion Map WFL1 (City of Chelsea)

`government.usgis_city_of_chelse_top3.get` · `GET /services/Chelsea_Bluebikes_Expansion_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~100 ms

Chelsea Bluebikes Expansion Map WFL1, published by City of Chelsea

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
  "action": "government.usgis_city_of_chelse_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Chelsea

`government.usgis_city_of_chelse_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"City_of_Chelsea_Map_Layers"` |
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
  "action": "government.usgis_city_of_chelse_rows.get",
  "inputs": {
    "service": "City_of_Chelsea_Map_Layers",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

