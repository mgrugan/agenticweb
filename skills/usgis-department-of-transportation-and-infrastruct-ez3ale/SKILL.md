# Department of Transportation and Infrastructure

Public records and map data published by Department of Transportation and Infrastructure in the United States: Miami-Dade County Local Trolley Routes, Freight 12 22 2023 Layers, North Denver Safer Streets Basemap WFL1.

- **Category:** government
- **Website:** https://services5.arcgis.com/eZ3AleDZdwnqtB9E/arcgis/rest/services
- **API:** https://services5.arcgis.com/eZ3AleDZdwnqtB9E/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Department of Transportation and Infr…

`government.usgis_department_of_services.list` · `GET /services` · passed 3/3 live tests, ~810 ms

List the map data services published by Department of Transportation and Infrastructure

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_department_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Freight 12 22 2023 Layers (Department of Transportation and Infrastructure)

`government.usgis_department_of_top2.get` · `GET /services/Freight_12_22_2023_Layers/FeatureServer/104/query` · passed 3/3 live tests, ~103 ms

Freight 12 22 2023 Layers, published by Department of Transportation and Infrastructure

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
  "action": "government.usgis_department_of_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### North Denver Safer Streets Basemap WFL1 (Department of Transportation and Inf…

`government.usgis_department_of_top3.get` · `GET /services/North_Denver_Safer_Streets_Basemap_WFL1/FeatureServer/23/query` · passed 3/3 live tests, ~104 ms

North Denver Safer Streets Basemap WFL1, published by Department of Transportation and Infrastructure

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
  "action": "government.usgis_department_of_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/MDC_Local_Transit_Routes/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

