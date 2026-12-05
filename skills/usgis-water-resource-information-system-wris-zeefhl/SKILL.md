# Water Resource Information System (WRIS)

Public records and map data published by Water Resource Information System (WRIS) in the United States: VG Stormwater Network viewonly, Vine Grove Layers WFL1, Vine Grove Online 001.

- **Category:** government
- **Website:** https://services6.arcgis.com/ZEEfHlyOqtzNL4oA/arcgis/rest/services
- **API:** https://services6.arcgis.com/ZEEfHlyOqtzNL4oA/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Water Resource Information System (WRIS)

`government.usgis_water_resource_services.list` · `GET /services` · passed 3/3 live tests, ~141 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_water_resource_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### VG Stormwater Network viewonly (Water Resource Information System (WRIS))

`government.usgis_water_resource_top1.get` · `GET /services/VG_Stormwater_Network_viewonly/FeatureServer/0/query` · passed 3/3 live tests, ~342 ms

This service is used to view the stormwater network in a hosted environment.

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
  "action": "government.usgis_water_resource_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Vine Grove Layers WFL1 (Water Resource Information System (WRIS))

`government.usgis_water_resource_top2.get` · `GET /services/Vine_Grove_Layers_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~132 ms

City of Vine Grove Utilities & Zoning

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
  "action": "government.usgis_water_resource_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Vine Grove Online 001 (Water Resource Information System (WRIS))

`government.usgis_water_resource_top3.get` · `GET /services/Vine_Grove_Online_001/FeatureServer/2/query` · passed 3/3 live tests, ~158 ms

City of Vine Grove online GIS mapping info.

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
  "action": "government.usgis_water_resource_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Water Resource Information System (…

`government.usgis_water_resource_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

Get rows from any data layer published by Water Resource Information System (WRIS)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"VG_Stormwater_Network_viewonly"` |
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
  "action": "government.usgis_water_resource_rows.get",
  "inputs": {
    "service": "VG_Stormwater_Network_viewonly",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

