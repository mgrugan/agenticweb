# U.S. Census Bureau (USCB)

Public records and map data published by U.S. Census Bureau (USCB) in the United States: FY 2021 NewMarketTaxCredit IA NE, LIHTC DouglasNE PottIA HUD, NHAF Letters.

- **Category:** government
- **Website:** https://services3.arcgis.com/XQmziKkQcPu8VdFi/arcgis/rest/services
- **API:** https://services3.arcgis.com/XQmziKkQcPu8VdFi/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Census Bureau (USCB)

`government.usgis_u_s_census_bur_services.list` · `GET /services` · passed 3/3 live tests, ~189 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_census_bur_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### FY 2021 NewMarketTaxCredit IA NE (U.S. Census Bureau (USCB))

`government.usgis_u_s_census_bur_top1.get` · `GET /services/FY_2021_NewMarketTaxCredit_IA_NE/FeatureServer/38/query` · passed 3/3 live tests, ~689 ms

FY 2003 to 2019. Reporting 2021. Source: https://www.cdfifund.gov/documents/data-releases The New Markets Tax Credit Program (NMTC Program) permits investors to receive a credit against Federal income taxes for making qualified equity investments (QEIs) in designated Community Development Entities (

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
  "action": "government.usgis_u_s_census_bur_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LIHTC DouglasNE PottIA HUD (U.S. Census Bureau (USCB))

`government.usgis_u_s_census_bur_top2.get` · `GET /services/LIHTC_DouglasNE_PottIA_HUD/FeatureServer/31/query` · passed 3/3 live tests, ~93 ms

Low Income Housing Tax Credits - Placed in Service 1987-2020 (Douglas County, NE & Pottawattamie County, IA) Source: https://lihtc.huduser.gov/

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
  "action": "government.usgis_u_s_census_bur_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NHAF Letters (U.S. Census Bureau (USCB))

`government.usgis_u_s_census_bur_top3.get` · `GET /services/NHAF_Letters/FeatureServer/8/query` · passed 3/3 live tests, ~84 ms

NHAF Letters – these letters were sent to property owners that we identified as having delinquent property taxes or assessments. The letters informed the property owners of the Nebraska Homeowners Assistance Fund (NHAF), which could provide grant funding to help homeowners with COVID related tax and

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
  "action": "government.usgis_u_s_census_bur_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Census Bureau (USCB)

`government.usgis_u_s_census_bur_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"FY_2021_NewMarketTaxCredit_IA_NE"` |
| `layer` | yes | integer | `38` |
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
  "action": "government.usgis_u_s_census_bur_rows.get",
  "inputs": {
    "service": "FY_2021_NewMarketTaxCredit_IA_NE",
    "layer": 38,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

