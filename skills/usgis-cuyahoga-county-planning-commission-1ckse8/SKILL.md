# Cuyahoga County Planning Commission

Public records and map data published by Cuyahoga County Planning Commission in the United States: GCRTA - Bus and Rail Routes (Cuyahoga County), Census - Municipal Boundaries (Cuyahoga County), ODOT - Pedestrian and Bicycle Crash Inventory (Cuyahoga County).

- **Category:** government
- **Website:** https://services8.arcgis.com/1cKSe8lh4duMZ8W0/arcgis/rest/services
- **API:** https://services8.arcgis.com/1cKSe8lh4duMZ8W0/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Cuyahoga County Planning Commission

`government.usgis_cuyahoga_count_services.list` · `GET /services` · passed 3/3 live tests, ~200 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_cuyahoga_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### GCRTA - Bus and Rail Routes (Cuyahoga County) (Cuyahoga County Planning Commi…

`government.usgis_cuyahoga_count_top1.get` · `GET /services/RTA_Routes/FeatureServer/5/query` · passed 3/3 live tests, ~114 ms

GCRTA Transit Routes refers to the geographical information about the routes of public transit systems operated by the Greater Cleveland Regional Transportation Authority (RTA) with data collected by GTFS and provided by Mobility Database.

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
  "action": "government.usgis_cuyahoga_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Census - Municipal Boundaries (Cuyahoga County) (Cuyahoga County Planning Com…

`government.usgis_cuyahoga_count_top2.get` · `GET /services/Census_Municipal_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

Municipal boundaries representative of populated places within Cuyahoga County, Ohio, including incorporated places, census-designated places, as defined by the U.S. Census Bureau. Township areas are included based on modifications by County Planning staff.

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
  "action": "government.usgis_cuyahoga_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ODOT - Pedestrian and Bicycle Crash Inventory (Cuyahoga County) (Cuyahoga Cou…

`government.usgis_cuyahoga_count_top3.get` · `GET /services/ODOT_Pedestrian_and_Bicycle_Crash_Inventory_/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

The ODOT Crash Inventory dataset, put together by Ohio's Department of Transportation (ODOT) and provided through their TIMS REST Services, gives a detailed look at specifically pedestrian and bicycle traffic accidents in Cuyahoga County.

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
  "action": "government.usgis_cuyahoga_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Cuyahoga County Planning Commission

`government.usgis_cuyahoga_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~39 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"RTA_Routes"` |
| `layer` | yes | integer | `5` |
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
  "action": "government.usgis_cuyahoga_count_rows.get",
  "inputs": {
    "service": "RTA_Routes",
    "layer": 5,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

