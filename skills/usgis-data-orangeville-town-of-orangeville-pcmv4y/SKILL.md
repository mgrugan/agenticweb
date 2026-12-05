# Data Orangeville - Town of Orangeville

Public records and map data published by Data Orangeville - Town of Orangeville in the United States: Source Water Layers, Sensitive Receptors.

- **Category:** government
- **Website:** https://services3.arcgis.com/pCmV4YWmyIH9CmGq/arcgis/rest/services
- **API:** https://services3.arcgis.com/pCmV4YWmyIH9CmGq/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Data Orangeville - Town of Orangeville

`government.usgis_data_orangevil_services.list` · `GET /services` · passed 3/3 live tests, ~150 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_data_orangevil_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Source Water Layers (Data Orangeville - Town of Orangeville)

`government.usgis_data_orangevil_top1.get` · `GET /services/SourceWater/FeatureServer/1/query` · passed 3/3 live tests, ~110 ms

Wellhead Protection Area's, includes only travel time, not vulnerability of area.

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
  "action": "government.usgis_data_orangevil_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sensitive Receptors (Data Orangeville - Town of Orangeville)

`government.usgis_data_orangevil_top2.get` · `GET /services/SensReceptors/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

Sensitive Receptors as designated in the Open Air Burning Bylaw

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
  "action": "government.usgis_data_orangevil_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Data Orangeville - Town of Orangeville

`government.usgis_data_orangevil_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SourceWater"` |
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
  "action": "government.usgis_data_orangevil_rows.get",
  "inputs": {
    "service": "SourceWater",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

