# Texas Historical Commission

Public records and map data published by Texas Historical Commission in the United States: SDOH Climate Environmental Factors June2025, Test WFL1, TexasCases.

- **Category:** government
- **Website:** https://services1.arcgis.com/BSnEnFfEn54YLVeq/arcgis/rest/services
- **API:** https://services1.arcgis.com/BSnEnFfEn54YLVeq/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### SDOH Climate Environmental Factors June2025 (Texas Historical Commission)

`government.usgis_texas_historic_top1.get` · `GET /services/SDOH_All_Nueces_County_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~301 ms

SDOH All Factors for Nueces County, Texas, June 2025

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
  "action": "government.usgis_texas_historic_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Test WFL1 (Texas Historical Commission)

`government.usgis_texas_historic_top2.get` · `GET /services/Test_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~144 ms

TestMap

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
  "action": "government.usgis_texas_historic_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Texas Historical Commission

`government.usgis_texas_historic_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~80 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SDOH_All_Nueces_County_WFL1"` |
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
  "action": "government.usgis_texas_historic_rows.get",
  "inputs": {
    "service": "SDOH_All_Nueces_County_WFL1",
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

## Not used

- `/services`: failed live test: unstable response shape
- `/services/TexasCases/FeatureServer/1/query`: failed live test: site returned an error

