# US Census Bureau

Public records and map data published by US Census Bureau in the United States: 2024 Census NWNMCOG WFL1, Census Tracts Low Income Communities Extracted From LivingAtlas, Tract Extracted from Living Atlas 2016 2020 ACS Race.

- **Category:** government
- **Website:** https://services8.arcgis.com/k9pwwnpCBRbIC1RQ/arcgis/rest/services
- **API:** https://services8.arcgis.com/k9pwwnpCBRbIC1RQ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by US Census Bureau

`government.usgis_us_census_bure_services.list` · `GET /services` · passed 3/3 live tests, ~817 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_us_census_bure_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 2024 Census NWNMCOG WFL1 (US Census Bureau)

`government.usgis_us_census_bure_top1.get` · `GET /services/2024_Census_NWNMCOG_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

US Census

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
  "action": "government.usgis_us_census_bure_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Census Tracts Low Income Communities Extracted From LivingAtlas (US Census Bu…

`government.usgis_us_census_bure_top2.get` · `GET /services/Census_Tracts_Low_Income_Communities_Extracted_From_LivingAtlas/FeatureServer/8/query` · passed 3/3 live tests, ~669 ms

Census Tracts of Low Income Communities in 3 counties of Northwest New Mexico on Nov. 2022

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
  "action": "government.usgis_us_census_bure_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tract Extracted from Living Atlas 2016 2020 ACS Race (US Census Bureau)

`government.usgis_us_census_bure_top3.get` · `GET /services/Tract_Extracted_from_Living_Atlas_2016_2020_ACS_Race/FeatureServer/24/query` · passed 3/3 live tests, ~84 ms

Census tracts in Cibola, McKinley, and San Juan County in New Mexico extracted from Living Atlas on Jan 2023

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
  "action": "government.usgis_us_census_bure_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by US Census Bureau

`government.usgis_us_census_bure_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~667 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"2024_Census_NWNMCOG_WFL1"` |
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
  "action": "government.usgis_us_census_bure_rows.get",
  "inputs": {
    "service": "2024_Census_NWNMCOG_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

