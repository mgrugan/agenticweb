# Topeka GIS

Public records and map data published by Topeka GIS in the United States: Council Redistricting, NeighborhoodRevitalizationProgram.

- **Category:** government
- **Website:** https://services1.arcgis.com/EvtgI3PZ9PyCGJZS/arcgis/rest/services
- **API:** https://services1.arcgis.com/EvtgI3PZ9PyCGJZS/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Topeka GIS

`government.usgis_topeka_gis_evt_services.list` · `GET /services` · passed 3/3 live tests, ~1028 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_topeka_gis_evt_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Council Redistricting (Topeka GIS)

`government.usgis_topeka_gis_evt_top1.get` · `GET /services/Council_Redistricting/FeatureServer/0/query` · passed 3/3 live tests, ~1369 ms

Service for council redistricting. Includes current district boundaries and potential changes.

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
  "action": "government.usgis_topeka_gis_evt_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NeighborhoodRevitalizationProgram (Topeka GIS)

`government.usgis_topeka_gis_evt_top2.get` · `GET /services/NeighborhoodRevitalizationProgram/FeatureServer/0/query` · passed 3/3 live tests, ~221 ms

Neighborhood Revitalization Program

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
  "action": "government.usgis_topeka_gis_evt_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Topeka GIS

`government.usgis_topeka_gis_evt_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~95 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Council_Redistricting"` |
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
  "action": "government.usgis_topeka_gis_evt_rows.get",
  "inputs": {
    "service": "Council_Redistricting",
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

