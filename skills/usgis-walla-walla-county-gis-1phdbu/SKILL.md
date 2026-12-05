# Walla Walla County GIS

Public records and map data published by Walla Walla County GIS in the United States: Critical Areas, Hazards, Parks.

- **Category:** government
- **Website:** https://services8.arcgis.com/1PhDbUrDTOM4lipn/arcgis/rest/services
- **API:** https://services8.arcgis.com/1PhDbUrDTOM4lipn/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Walla Walla County GIS

`government.usgis_walla_walla_co_services.list` · `GET /services` · passed 3/3 live tests, ~191 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_walla_walla_co_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Critical Areas (Walla Walla County GIS)

`government.usgis_walla_walla_co_top1.get` · `GET /services/Planning_CriticalAreas/FeatureServer/1/query` · passed 3/3 live tests, ~80 ms

Critical Areas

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
  "action": "government.usgis_walla_walla_co_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Hazards (Walla Walla County GIS)

`government.usgis_walla_walla_co_top2.get` · `GET /services/General_Hazards/FeatureServer/1/query` · passed 3/3 live tests, ~88 ms

Hazards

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
  "action": "government.usgis_walla_walla_co_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parks (Walla Walla County GIS)

`government.usgis_walla_walla_co_top3.get` · `GET /services/General_Parks/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

Parks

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
  "action": "government.usgis_walla_walla_co_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Walla Walla County GIS

`government.usgis_walla_walla_co_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Planning_CriticalAreas"` |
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
  "action": "government.usgis_walla_walla_co_rows.get",
  "inputs": {
    "service": "Planning_CriticalAreas",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

