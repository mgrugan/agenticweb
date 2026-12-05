# Scottsville Department of GIS

Public records and map data published by Scottsville Department of GIS in the United States: P Z FLOODPLAIN MAP WFL1, Scottsville Parks and Recreation, Allen County Road Atlas.

- **Category:** government
- **Website:** https://services2.arcgis.com/rWBXXM3V5IXrtnYJ/arcgis/rest/services
- **API:** https://services2.arcgis.com/rWBXXM3V5IXrtnYJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Scottsville Department of GIS

`government.usgis_scottsville_de_services.list` · `GET /services` · passed 3/3 live tests, ~285 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_scottsville_de_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### P Z FLOODPLAIN MAP WFL1 (Scottsville Department of GIS)

`government.usgis_scottsville_de_top1.get` · `GET /services/P_Z_FLOODPLAIN_MAP_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

Flood plain map for Allen County, Kentucky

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
  "action": "government.usgis_scottsville_de_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Allen County Road Atlas (Scottsville Department of GIS)

`government.usgis_scottsville_de_top3.get` · `GET /services/atlas_roads_1_26/FeatureServer/0/query` · passed 3/3 live tests, ~136 ms

Feature layer of road centerlines within Allen County, Kentucky. Roads classified by ownership, speed limit, route IDs, and other attributes. Produced by the Kentucky Transportation Cabinet. Updated by the City of Scottsville GIS Department.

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
  "action": "government.usgis_scottsville_de_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Scottsville Department of GIS

`government.usgis_scottsville_de_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"P_Z_FLOODPLAIN_MAP_WFL1"` |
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
  "action": "government.usgis_scottsville_de_rows.get",
  "inputs": {
    "service": "P_Z_FLOODPLAIN_MAP_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/Scottsville_Parks_and_Recreation/FeatureServer/0/query`: failed live test: site returned an error

