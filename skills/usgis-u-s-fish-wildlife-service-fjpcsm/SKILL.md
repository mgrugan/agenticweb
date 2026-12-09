# U.S. Fish & Wildlife Service

Public records and map data published by U.S. Fish & Wildlife Service in the United States: Northeastern States Town Boundary Set, Northeastern States County Boundary Set, CT NWI 2024 Wetlands.

- **Category:** government
- **Website:** https://services1.arcgis.com/FjPcSmEFuDYlIdKC/arcgis/rest/services
- **API:** https://services1.arcgis.com/FjPcSmEFuDYlIdKC/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Fish & Wildlife Service

`government.usgis_u_s_fish_wildl_services.list` · `GET /services` · passed 3/3 live tests, ~445 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_fish_wildl_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Northeastern States Town Boundary Set (U.S. Fish & Wildlife Service)

`government.usgis_u_s_fish_wildl_top1.get` · `GET /services/Northeastern_States_Town_Boundary_Set/FeatureServer/0/query` · passed 3/3 live tests, ~52 ms

Northeastern States Town Boundaries Set includes: Northeast Town Lines, Northeast Town Polygon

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
  "action": "government.usgis_u_s_fish_wildl_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Northeastern States County Boundary Set (U.S. Fish & Wildlife Service)

`government.usgis_u_s_fish_wildl_top2.get` · `GET /services/Northeastern_States_County_Boundary_Set/FeatureServer/0/query` · passed 3/3 live tests, ~60 ms

Northeastern States County Boundaries Set includes: Northeast County Lines, Northeast County Polygon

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
  "action": "government.usgis_u_s_fish_wildl_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CT NWI 2024 Wetlands (U.S. Fish & Wildlife Service)

`government.usgis_u_s_fish_wildl_top3.get` · `GET /services/CT_NWI_2024_Wetlands/FeatureServer/3/query` · passed 3/3 live tests, ~42 ms

The present goal of the Service is to provide the citizens of the United States and its Trust Territories with current geospatially referenced information on the status, extent, characteristics and functions of wetlands, riparian, deepwater and related aquatic habitats in priority areas to promote t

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
  "action": "government.usgis_u_s_fish_wildl_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Fish & Wildlife Service

`government.usgis_u_s_fish_wildl_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~6 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Northeastern_States_Town_Boundary_Set"` |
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
  "action": "government.usgis_u_s_fish_wildl_rows.get",
  "inputs": {
    "service": "Northeastern_States_Town_Boundary_Set",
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

