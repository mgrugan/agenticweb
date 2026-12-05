# SANDAG using data provided by the United States Census Bureau (TIGER).

Public records and map data published by SANDAG using data provided by the United States Census Bureau (TIGER). in the United States: Trace HistoricalResults - production, Capstone Map V5 2 WFL1, California Kelp Project WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/eGSDp8lpKe5izqVc/arcgis/rest/services
- **API:** https://services1.arcgis.com/eGSDp8lpKe5izqVc/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Trace HistoricalResults - production (SANDAG using data provided by the Unite…

`government.usgis_sandag_using_d_top1.get` · `GET /services/Buildings_UCSanDiego_Trace_948ddfcea7074e4baefd59c0b1cd4a90/FeatureServer/0/query` · passed 3/3 live tests, ~135 ms

Trace HistoricalResults - production, published by SANDAG using data provided by the United States Census Bureau (TIGER).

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
  "action": "government.usgis_sandag_using_d_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Capstone Map V5 2 WFL1 (SANDAG using data provided by the United States Censu…

`government.usgis_sandag_using_d_top2.get` · `GET /services/Capstone_Map_V5_2_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

Capstone Map V5 2 WFL1, published by SANDAG using data provided by the United States Census Bureau (TIGER).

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
  "action": "government.usgis_sandag_using_d_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### California Kelp Project WFL1 (SANDAG using data provided by the United States…

`government.usgis_sandag_using_d_top3.get` · `GET /services/California_Kelp_Project_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

This map shows kelp coverage for California for 3 selected years.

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
  "action": "government.usgis_sandag_using_d_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by SANDAG using data provided by the U…

`government.usgis_sandag_using_d_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~62 ms

Get rows from any data layer published by SANDAG using data provided by the United States Census Bureau (TIGER).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Buildings_UCSanDiego_Trace_948ddfcea7074e4baefd59c0b1cd4a90"` |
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
  "action": "government.usgis_sandag_using_d_rows.get",
  "inputs": {
    "service": "Buildings_UCSanDiego_Trace_948ddfcea7074e4baefd59c0b1cd4a90",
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

