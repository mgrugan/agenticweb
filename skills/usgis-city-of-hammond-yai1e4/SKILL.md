# City of Hammond

Public records and map data published by City of Hammond in the United States: City Base Map WFL1, City Facilities and Buildings, PoliceDispatch WFL1.

- **Category:** government
- **Website:** https://services3.arcgis.com/Yai1e4WSf7DPtolL/arcgis/rest/services
- **API:** https://services3.arcgis.com/Yai1e4WSf7DPtolL/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Hammond

`government.usgis_city_of_hammon_services.list` · `GET /services` · passed 3/3 live tests, ~151 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_hammon_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Base Map WFL1 (City of Hammond)

`government.usgis_city_of_hammon_top1.get` · `GET /services/City_Base_Map_WFL1/FeatureServer/2/query` · passed 3/3 live tests, ~105 ms

City Base Map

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
  "action": "government.usgis_city_of_hammon_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Facilities and Buildings (City of Hammond)

`government.usgis_city_of_hammon_top2.get` · `GET /services/Facilities_view/FeatureServer/14/query` · passed 3/3 live tests, ~86 ms

Public Buildings and Services within the City of Hammond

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
  "action": "government.usgis_city_of_hammon_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PoliceDispatch WFL1 (City of Hammond)

`government.usgis_city_of_hammon_top3.get` · `GET /services/PoliceDispatch_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~75 ms

Police Dispatch Information Set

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
  "action": "government.usgis_city_of_hammon_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Hammond

`government.usgis_city_of_hammon_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"City_Base_Map_WFL1"` |
| `layer` | yes | integer | `2` |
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
  "action": "government.usgis_city_of_hammon_rows.get",
  "inputs": {
    "service": "City_Base_Map_WFL1",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

