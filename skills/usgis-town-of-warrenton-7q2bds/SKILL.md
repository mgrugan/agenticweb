# Town of Warrenton

Public records and map data published by Town of Warrenton in the United States: TOW Zoning Districts, Historic District Overlay Area, TOW PUD Zoning Overlay.

- **Category:** government
- **Website:** https://services3.arcgis.com/7Q2bdSYWSeUYx2U5/arcgis/rest/services
- **API:** https://services3.arcgis.com/7Q2bdSYWSeUYx2U5/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Warrenton

`government.usgis_town_of_warren_services.list` · `GET /services` · passed 3/3 live tests, ~145 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_town_of_warren_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TOW Zoning Districts (Town of Warrenton)

`government.usgis_town_of_warren_top1.get` · `GET /services/ZoningOnlineMDX_07082020/FeatureServer/0/query` · passed 3/3 live tests, ~115 ms

Zoning Layers Town of Warrenton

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
  "action": "government.usgis_town_of_warren_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Historic District Overlay Area (Town of Warrenton)

`government.usgis_town_of_warren_top2.get` · `GET /services/HDOnlinePoly_07082020/FeatureServer/0/query` · passed 3/3 live tests, ~125 ms

Historic District Overlay Town of Warrenton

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
  "action": "government.usgis_town_of_warren_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TOW PUD Zoning Overlay (Town of Warrenton)

`government.usgis_town_of_warren_top3.get` · `GET /services/IPUDOnlineMDX_07082020/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

PUD Overlay Town of Warrenton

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
  "action": "government.usgis_town_of_warren_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Town of Warrenton

`government.usgis_town_of_warren_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ZoningOnlineMDX_07082020"` |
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
  "action": "government.usgis_town_of_warren_rows.get",
  "inputs": {
    "service": "ZoningOnlineMDX_07082020",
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

