# gis.sewrpc.org

Public records and map data published by gis.sewrpc.org in the United States: Land Use 2010, Land Use 2000, Wetland Inventory.

- **Category:** government
- **Website:** https://gis.sewrpc.org/server/rest/services
- **API:** https://gis.sewrpc.org/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.sewrpc.org

`government.usgis_gis_sewrpc_services.list` · `GET /services` · passed 3/3 live tests, ~49 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_sewrpc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Land Use 2010 (gis.sewrpc.org)

`government.usgis_gis_sewrpc_top1.get` · `GET /services/RMS_Separate_Layers_test/LandUse_2010/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

Hosted Feature Service from GISData.DBO.LandUse_2010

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
  "action": "government.usgis_gis_sewrpc_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Land Use 2000 (gis.sewrpc.org)

`government.usgis_gis_sewrpc_top2.get` · `GET /services/RMS_Separate_Layers_test/LandUse_2000/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

Hosted Feature Service from GISData.DBO.LandUse_2000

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
  "action": "government.usgis_gis_sewrpc_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Wetland Inventory (gis.sewrpc.org)

`government.usgis_gis_sewrpc_top3.get` · `GET /services/RMS_Separate_Layers_test/Wetlands_Inventory/FeatureServer/0/query` · passed 3/3 live tests, ~56 ms

Feature layer created from GISData.DBO.2015_Wisconsin_Wetland_Polygon - From 2015 Wisconsin Wetland Inventory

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
  "action": "government.usgis_gis_sewrpc_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.sewrpc.org.

