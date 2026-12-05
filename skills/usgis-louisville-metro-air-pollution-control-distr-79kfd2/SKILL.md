# Louisville Metro Air Pollution Control District

Public records and map data published by Louisville Metro Air Pollution Control District in the United States: Vaccination Rate by Zip code last Saturday in Jefferson County, KY Public, URBAN FORESTRY REFERENCE LAYERS - update, URBAN FORESTRY REFERENCE JUNE24.

- **Category:** government
- **Website:** https://services1.arcgis.com/79kfd2K6fskCAkyg/arcgis/rest/services
- **API:** https://services1.arcgis.com/79kfd2K6fskCAkyg/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Louisville Metro Air Pollution Contro…

`government.usgis_louisville_met_services.list` · `GET /services` · passed 3/3 live tests, ~990 ms

List the map data services published by Louisville Metro Air Pollution Control District

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_louisville_met_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Vaccination Rate by Zip code last Saturday in Jefferson County, KY Public (Lo…

`government.usgis_louisville_met_top1.get` · `GET /services/Vaccination_Rate_by_Zip_code_last_Saturday_in_Jefferson_County_Public/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

Provides weekly account of rate of first doses given to Jefferson County residents by zip code. ACS 2019 demographics are referenced in population counts and calculations.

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
  "action": "government.usgis_louisville_met_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### URBAN FORESTRY REFERENCE LAYERS - update (Louisville Metro Air Pollution Cont…

`government.usgis_louisville_met_top2.get` · `GET /services/URBAN_FORESTRY_REFERENCE_MAP_TEMPLATE/FeatureServer/2/query` · passed 3/3 live tests, ~108 ms

URBAN FORESTRY REFERENCE LAYERS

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
  "action": "government.usgis_louisville_met_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### URBAN FORESTRY REFERENCE JUNE24 (Louisville Metro Air Pollution Control Distr…

`government.usgis_louisville_met_top3.get` · `GET /services/URBAN_FORESTRY_REFERENCE/FeatureServer/0/query` · passed 3/3 live tests, ~72 ms

URBAN FORESTRY REFERENCE JUNE24, published by Louisville Metro Air Pollution Control District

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
  "action": "government.usgis_louisville_met_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Louisville Metro Air Pollution Cont…

`government.usgis_louisville_met_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~79 ms

Get rows from any data layer published by Louisville Metro Air Pollution Control District

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Vaccination_Rate_by_Zip_code_last_Saturday_in_Jefferson_County_Public"` |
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
  "action": "government.usgis_louisville_met_rows.get",
  "inputs": {
    "service": "Vaccination_Rate_by_Zip_code_last_Saturday_in_Jefferson_County_Public",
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

