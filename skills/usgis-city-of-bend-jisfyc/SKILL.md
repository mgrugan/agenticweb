# City of Bend

Public records and map data published by City of Bend in the United States: City Facilities Workspaces Public, ServiceAreas, Volunteer Tree Inventory.

- **Category:** government
- **Website:** https://services5.arcgis.com/JisFYcK2mIVg9ueP/arcgis/rest/services
- **API:** https://services5.arcgis.com/JisFYcK2mIVg9ueP/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Bend

`government.usgis_city_of_bend_j_services.list` · `GET /services` · passed 3/3 live tests, ~574 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_bend_j_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Facilities Workspaces Public (City of Bend)

`government.usgis_city_of_bend_j_top1.get` · `GET /services/City_Facilities_Workspaces_Public/FeatureServer/1/query` · passed 3/3 live tests, ~64 ms

Non-editable public facing view of reservable and non-reservable workspaces for City of Bend campuses.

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
  "action": "government.usgis_city_of_bend_j_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ServiceAreas (City of Bend)

`government.usgis_city_of_bend_j_top2.get` · `GET /services/ServiceAreas_456f9c19ac4b4b3ea759b7671f931314/FeatureServer/1/query` · passed 3/3 live tests, ~213 ms

A feature layer used to store parking restrictions and service district information.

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
  "action": "government.usgis_city_of_bend_j_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Volunteer Tree Inventory (City of Bend)

`government.usgis_city_of_bend_j_top3.get` · `GET /services/service_b8c085f8c6f543658e06d452bf211869/FeatureServer/0/query` · passed 3/3 live tests, ~360 ms

Volunteer Tree Inventory, published by City of Bend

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
  "action": "government.usgis_city_of_bend_j_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Bend

`government.usgis_city_of_bend_j_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"City_Facilities_Workspaces_Public"` |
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
  "action": "government.usgis_city_of_bend_j_rows.get",
  "inputs": {
    "service": "City_Facilities_Workspaces_Public",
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

