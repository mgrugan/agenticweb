# ODOT GIS Management Branch

Public records and map data published by ODOT GIS Management Branch in the United States: Norwood MA SchoolOptimizationStoryMap WFL1, Draft Map 7 WFL1, Blue Hills Deliverables WFL1.

- **Category:** government
- **Website:** https://services9.arcgis.com/uoP8FL0VFLmhEtBy/arcgis/rest/services
- **API:** https://services9.arcgis.com/uoP8FL0VFLmhEtBy/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ODOT GIS Management Branch

`government.usgis_odot_gis_manag_services.list` · `GET /services` · passed 3/3 live tests, ~164 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_odot_gis_manag_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Norwood MA SchoolOptimizationStoryMap WFL1 (ODOT GIS Management Branch)

`government.usgis_odot_gis_manag_top1.get` · `GET /services/Norwood_MA_SchoolOptimizationStoryMap_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

Norwood MA SchoolOptimizationStoryMap WFL1, published by ODOT GIS Management Branch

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
  "action": "government.usgis_odot_gis_manag_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Draft Map 7 WFL1 (ODOT GIS Management Branch)

`government.usgis_odot_gis_manag_top2.get` · `GET /services/Draft_Map_7_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~164 ms

Draft Map 7 WFL1, published by ODOT GIS Management Branch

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
  "action": "government.usgis_odot_gis_manag_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Blue Hills Deliverables WFL1 (ODOT GIS Management Branch)

`government.usgis_odot_gis_manag_top3.get` · `GET /services/Blue_Hills_Deliverables_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~223 ms

Blue Hills Deliverables WFL1, published by ODOT GIS Management Branch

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
  "action": "government.usgis_odot_gis_manag_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by ODOT GIS Management Branch

`government.usgis_odot_gis_manag_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~44 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Norwood_MA_SchoolOptimizationStoryMap_WFL1"` |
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
  "action": "government.usgis_odot_gis_manag_rows.get",
  "inputs": {
    "service": "Norwood_MA_SchoolOptimizationStoryMap_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

