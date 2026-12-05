# Hot Springs County

Public records and map data published by Hot Springs County in the United States: Base Map, HSC County Roads, HSC Road Segments.

- **Category:** government
- **Website:** https://services5.arcgis.com/pEpADGtGAxLth6gk/arcgis/rest/services
- **API:** https://services5.arcgis.com/pEpADGtGAxLth6gk/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Hot Springs County

`government.usgis_hot_springs_co_services.list` · `GET /services` · passed 3/3 live tests, ~190 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_hot_springs_co_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Base Map (Hot Springs County)

`government.usgis_hot_springs_co_top1.get` · `GET /services/Base_Map/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

Tile version of the basemap to fix display issues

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
  "action": "government.usgis_hot_springs_co_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HSC County Roads (Hot Springs County)

`government.usgis_hot_springs_co_top2.get` · `GET /services/HSC_County_Roads/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

County Roads in Hot Springs County, Wyoming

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
  "action": "government.usgis_hot_springs_co_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HSC Road Segments (Hot Springs County)

`government.usgis_hot_springs_co_top3.get` · `GET /services/HSC_Road_Segments/FeatureServer/0/query` · passed 3/3 live tests, ~168 ms

Polygon feature with attribute data containing surface changes, range of speed limits for each road, area in square yards, and length in miles for each county road in Hot Springs County, Wyoming.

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
  "action": "government.usgis_hot_springs_co_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Hot Springs County

`government.usgis_hot_springs_co_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Base_Map"` |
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
  "action": "government.usgis_hot_springs_co_rows.get",
  "inputs": {
    "service": "Base_Map",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

