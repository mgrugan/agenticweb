# US Census Bureau

Public records and map data published by US Census Bureau in the United States: Kentucky Primary Care Accessibility and Transportation Disadvantaged Index Layer, SC Places Index, Pee Dee Analysis - BSHA 480 Spring 2025.

- **Category:** government
- **Website:** https://services.arcgis.com/L2WXFx9ePOpz5meU/arcgis/rest/services
- **API:** https://services.arcgis.com/L2WXFx9ePOpz5meU/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by US Census Bureau

`government.usgis_us_census_bure_services.list` · `GET /services` · passed 3/3 live tests, ~1500 ms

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

### Kentucky Primary Care Accessibility and Transportation Disadvantaged Index La…

`government.usgis_us_census_bure_top1.get` · `GET /services/KY_Health_Transportation_Index/FeatureServer/0/query` · passed 3/3 live tests, ~405 ms

Analysis of Health and Transportation Barriers by ZCTA in Kentucky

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

### SC Places Index (US Census Bureau)

`government.usgis_us_census_bure_top2.get` · `GET /services/SC_Places_Index/FeatureServer/0/query` · passed 3/3 live tests, ~180 ms

Relative Health Index created from the CDC's PLACES data by Census Tract for South Carolina.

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

### Pee Dee Analysis - BSHA 480 Spring 2025 (US Census Bureau)

`government.usgis_us_census_bure_top3.get` · `GET /services/PeeDee_Suitability_Analysis/FeatureServer/0/query` · passed 3/3 live tests, ~151 ms

Suitability Analysis for the Pee Dee Region done by the SP 2025 BSHA 480 Course.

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

`government.usgis_us_census_bure_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~159 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"KY_Health_Transportation_Index"` |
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
    "service": "KY_Health_Transportation_Index",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

