# US Census Bureau and National Renewable Energy Laboratory

Public records and map data published by US Census Bureau and National Renewable Energy Laboratory in the United States: Coronavirus COVID-19 Cases V2, Coronavirus COVID-19 Cases, ncov cases.

- **Category:** government
- **Website:** https://services1.arcgis.com/0MSEUqKaxRlEPj5g/arcgis/rest/services
- **API:** https://services1.arcgis.com/0MSEUqKaxRlEPj5g/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Coronavirus COVID-19 Cases V2 (US Census Bureau and National Renewable Energy…

`government.usgis_us_census_bure_top1.get` · `GET /services/ncov_cases2_v1/FeatureServer/0/query` · passed 3/3 live tests, ~37 ms

This feature layer contains the most up-to-date COVID-19 cases and the latest trend plot. It covers China (province-level), the US (county-level), Canada (province-level), Australia (state-level), and the rest of the world (country-level).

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

### Coronavirus COVID-19 Cases (US Census Bureau and National Renewable Energy La…

`government.usgis_us_census_bure_top2.get` · `GET /services/Coronavirus_2019_nCoV_Cases/FeatureServer/0/query` · passed 3/3 live tests, ~38 ms

This feature layer contains the most up-to-date COVID-19 cases and latest trend plot. It covers China (in province level), the US, Canada, Australia (in city level), and the rest of the world (in country level).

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

### Ncov cases (US Census Bureau and National Renewable Energy Laboratory)

`government.usgis_us_census_bure_top3.get` · `GET /services/ncov_cases/FeatureServer/0/query` · passed 3/3 live tests, ~48 ms

ncov cases, published by US Census Bureau and National Renewable Energy Laboratory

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

### Get rows from any data layer published by US Census Bureau and National Renew…

`government.usgis_us_census_bure_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

Get rows from any data layer published by US Census Bureau and National Renewable Energy Laboratory

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ncov_cases2_v1"` |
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
    "service": "ncov_cases2_v1",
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

- `/services`: failed live test: response exceeds 1000000 bytes

