# Public Works GIS Coordinator - City of Waynesboro

Public records and map data published by Public Works GIS Coordinator - City of Waynesboro in the United States: PUBLIC, STORM PRO, WATER PRO.

- **Category:** government
- **Website:** https://services3.arcgis.com/mViSwZiWRTlITuys/arcgis/rest/services
- **API:** https://services3.arcgis.com/mViSwZiWRTlITuys/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Public Works GIS Coordinator - City o…

`government.usgis_public_works_g_services.list` · `GET /services` · passed 3/3 live tests, ~114 ms

List the map data services published by Public Works GIS Coordinator - City of Waynesboro

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_public_works_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PUBLIC (Public Works GIS Coordinator - City of Waynesboro)

`government.usgis_public_works_g_top1.get` · `GET /services/PUBLIC/FeatureServer/47/query` · passed 3/3 live tests, ~113 ms

Public Works feature class layers that are available to the Public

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
  "action": "government.usgis_public_works_g_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### STORM PRO (Public Works GIS Coordinator - City of Waynesboro)

`government.usgis_public_works_g_top2.get` · `GET /services/STORM_PRO/FeatureServer/0/query` · passed 3/3 live tests, ~144 ms

PW GIS UTILITIES MAP FOR CREWS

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
  "action": "government.usgis_public_works_g_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WATER PRO (Public Works GIS Coordinator - City of Waynesboro)

`government.usgis_public_works_g_top3.get` · `GET /services/WATER_PRO/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

PW GIS UTILITIES MAP FOR CREWS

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
  "action": "government.usgis_public_works_g_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Public Works GIS Coordinator - City…

`government.usgis_public_works_g_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~46 ms

Get rows from any data layer published by Public Works GIS Coordinator - City of Waynesboro

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PUBLIC"` |
| `layer` | yes | integer | `47` |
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
  "action": "government.usgis_public_works_g_rows.get",
  "inputs": {
    "service": "PUBLIC",
    "layer": 47,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

