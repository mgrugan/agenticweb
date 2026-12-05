# SRP Cartographic and GIS Services

Public records and map data published by SRP Cartographic and GIS Services in the United States: SRP PSA, Arizona NON SRP, SRP WSA.

- **Category:** government
- **Website:** https://services2.arcgis.com/ICaY8VX3lsUsMBRl/arcgis/rest/services
- **API:** https://services2.arcgis.com/ICaY8VX3lsUsMBRl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by SRP Cartographic and GIS Services

`government.usgis_srp_cartograph_services.list` · `GET /services` · passed 3/3 live tests, ~238 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_srp_cartograph_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SRP PSA (SRP Cartographic and GIS Services)

`government.usgis_srp_cartograph_top1.get` · `GET /services/SRP_PSA/FeatureServer/3/query` · passed 3/3 live tests, ~172 ms

This layer is a cut of the SRP power service area. This layer should not be used for any other purpose than the SRPnet webap. No display of this boundary is permitted without SRP written consent. Misrepresentation of this data will result in legal consequences.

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
  "action": "government.usgis_srp_cartograph_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Arizona NON SRP (SRP Cartographic and GIS Services)

`government.usgis_srp_cartograph_top2.get` · `GET /services/Arizona_NON_SRP/FeatureServer/1/query` · passed 3/3 live tests, ~129 ms

This layer is a cut of the SRP power service area. This layer should not be used for any other purpose than the SRPnet webap. No display of this boundary is permitted without SRP written consent. Misrepresentation of this data will result in legal consequences.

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
  "action": "government.usgis_srp_cartograph_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SRP WSA (SRP Cartographic and GIS Services)

`government.usgis_srp_cartograph_top3.get` · `GET /services/SRP_WSA/FeatureServer/2/query` · passed 3/3 live tests, ~112 ms

This layer is a cut of the SRP water service area. This layer should not be used for any other purpose than the SRPnet webap. No display of this boundary is permitted without SRP written consent. Misrepresentation of this data will result in legal consequences.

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
  "action": "government.usgis_srp_cartograph_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by SRP Cartographic and GIS Services

`government.usgis_srp_cartograph_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~58 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SRP_PSA"` |
| `layer` | yes | integer | `3` |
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
  "action": "government.usgis_srp_cartograph_rows.get",
  "inputs": {
    "service": "SRP_PSA",
    "layer": 3,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

