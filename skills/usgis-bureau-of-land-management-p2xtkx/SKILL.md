# Bureau of Land Management

Public records and map data published by Bureau of Land Management in the United States: Ownership, BLM FieldOffices, BigSolar Alt1 Utah.

- **Category:** government
- **Website:** https://services1.arcgis.com/p2XtKXP9hNryIuNG/arcgis/rest/services
- **API:** https://services1.arcgis.com/p2XtKXP9hNryIuNG/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Bureau of Land Management

`government.usgis_bureau_of_land_services.list` · `GET /services` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bureau_of_land_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Ownership (Bureau of Land Management)

`government.usgis_bureau_of_land_top1.get` · `GET /services/Ownership/FeatureServer/14/query` · passed 3/3 live tests, ~133 ms

Land Ownership in Utah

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
  "action": "government.usgis_bureau_of_land_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BLM FieldOffices (Bureau of Land Management)

`government.usgis_bureau_of_land_top2.get` · `GET /services/BLM_FieldOffices/FeatureServer/1/query` · passed 3/3 live tests, ~97 ms

BLM Field Office boundaries. Map layer includes URARA Conservation Coordinators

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
  "action": "government.usgis_bureau_of_land_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BigSolar Alt1 Utah (Bureau of Land Management)

`government.usgis_bureau_of_land_top3.get` · `GET /services/BigSolar_Alt1_Utah/FeatureServer/28/query` · passed 3/3 live tests, ~128 ms

Visualization of Alternative 1 for the January 2024 DRAFT Bureau of Land Management Solar Programmatic Environmental Impact Statement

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
  "action": "government.usgis_bureau_of_land_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Bureau of Land Management

`government.usgis_bureau_of_land_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~51 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Ownership"` |
| `layer` | yes | integer | `14` |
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
  "action": "government.usgis_bureau_of_land_rows.get",
  "inputs": {
    "service": "Ownership",
    "layer": 14,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

