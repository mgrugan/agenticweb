# Pittsburgh Regional Transit.

Public records and map data published by Pittsburgh Regional Transit. in the United States: PRT Routes - Current (by route), PRT Fare Locations current (2402), PRT Fixed Guideway Stations.

- **Category:** government
- **Website:** https://services3.arcgis.com/544gNI3xxlFIWuTc/arcgis/rest/services
- **API:** https://services3.arcgis.com/544gNI3xxlFIWuTc/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Pittsburgh Regional Transit

`government.usgis_pittsburgh_reg_services.list` · `GET /services` · passed 3/3 live tests, ~294 ms

List the map data services published by Pittsburgh Regional Transit.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_pittsburgh_reg_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PRT Routes - Current (by route) (Pittsburgh Regional Transit.)

`government.usgis_pittsburgh_reg_top1.get` · `GET /services/PRT_Routes_Current_by_route/FeatureServer/0/query` · passed 3/3 live tests, ~175 ms

Pittsburgh Regional Transit bus, rail, and incline routes and basic service information for the full system and by individual route.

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
  "action": "government.usgis_pittsburgh_reg_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PRT Fare Locations current (2402) (Pittsburgh Regional Transit.)

`government.usgis_pittsburgh_reg_top2.get` · `GET /services/PAAC_fareLoc_current/FeatureServer/0/query` · passed 3/3 live tests, ~305 ms

Port Authority fare purchase locations in 2402 pick.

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
  "action": "government.usgis_pittsburgh_reg_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Pittsburgh Regional Transit

`government.usgis_pittsburgh_reg_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

Get rows from any data layer published by Pittsburgh Regional Transit.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PRT_Routes_Current_by_route"` |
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
  "action": "government.usgis_pittsburgh_reg_rows.get",
  "inputs": {
    "service": "PRT_Routes_Current_by_route",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/Fixed_Guideway_Stations/FeatureServer/0/query`: failed live test: site returned an error

