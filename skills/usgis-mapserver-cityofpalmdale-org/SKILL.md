# mapserver.cityofpalmdale.org

Public records and map data published by mapserver.cityofpalmdale.org in the United States: City Limits, Economic Development Restaurants, Enterprise Zones.

- **Category:** government
- **Website:** https://mapserver.cityofpalmdale.org/arcgis/rest/services
- **API:** https://mapserver.cityofpalmdale.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by mapserver.cityofpalmdale.org

`government.usgis_mapserver_city_services.list` · `GET /services` · passed 3/3 live tests, ~146 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mapserver_city_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Limits (mapserver.cityofpalmdale.org)

`government.usgis_mapserver_city_top1.get` · `GET /services/General_Reference/GeneralReference/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

The published representation of Palmdale, CA city limits.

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
  "action": "government.usgis_mapserver_city_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Economic Development Restaurants (mapserver.cityofpalmdale.org)

`government.usgis_mapserver_city_top2.get` · `GET /services/Economic_Development_Restaurants/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

The published representation of Economic Development restaurants within the City of Palmdale, CA.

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
  "action": "government.usgis_mapserver_city_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Enterprise Zones (mapserver.cityofpalmdale.org)

`government.usgis_mapserver_city_top3.get` · `GET /services/Planning_Zoning/PlanningZoning/FeatureServer/4/query` · passed 3/3 live tests, ~98 ms

The published representation of enterprise zones in Palmdale, CA.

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
  "action": "government.usgis_mapserver_city_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by mapserver.cityofpalmdale.org

`government.usgis_mapserver_city_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~82 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Economic_Development_Restaurants"` |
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
  "action": "government.usgis_mapserver_city_rows.get",
  "inputs": {
    "service": "Economic_Development_Restaurants",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://mapserver.cityofpalmdale.org.

