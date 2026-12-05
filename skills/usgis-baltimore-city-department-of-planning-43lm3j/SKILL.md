# Baltimore City Department of Planning

Public records and map data published by Baltimore City Department of Planning in the United States: CIP Equity Layers, Join Features to Baltimore City Neighborhoods 2020 Population, SubcommitteePoints.

- **Category:** government
- **Website:** https://services1.arcgis.com/43Lm3JYE3nM91DAF/arcgis/rest/services
- **API:** https://services1.arcgis.com/43Lm3JYE3nM91DAF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Baltimore City Department of Planning

`government.usgis_baltimore_city_services.list` · `GET /services` · passed 3/3 live tests, ~239 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_baltimore_city_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CIP Equity Layers (Baltimore City Department of Planning)

`government.usgis_baltimore_city_top1.get` · `GET /services/CIP_Equity_Layers/FeatureServer/0/query` · passed 3/3 live tests, ~189 ms

Baltimore City Capital Improvement Projects, FY 2014-2023, and CSA Equity analysis.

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
  "action": "government.usgis_baltimore_city_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SubcommitteePoints (Baltimore City Department of Planning)

`government.usgis_baltimore_city_top3.get` · `GET /services/SubcommitteePoints/FeatureServer/2/query` · passed 3/3 live tests, ~221 ms

subcommittee_points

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
  "action": "government.usgis_baltimore_city_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Baltimore City Department of Planning

`government.usgis_baltimore_city_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~93 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CIP_Equity_Layers"` |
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
  "action": "government.usgis_baltimore_city_rows.get",
  "inputs": {
    "service": "CIP_Equity_Layers",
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

- `/services/Join_Features_to_Baltimore_City_Neighborhoods_2020_Population/FeatureServer/0/query`: failed live test: site returned an error

