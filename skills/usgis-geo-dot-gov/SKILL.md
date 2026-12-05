# geo.dot.gov

Public records and map data published by geo.dot.gov in the United States: Wisconsin DOT Traffic Counts, Tennessee 2018 PR - Tennessee PR 2018, ARNOLD KY 2019 - Kentucky.

- **Category:** government
- **Website:** https://geo.dot.gov/server/rest/services
- **API:** https://geo.dot.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by geo.dot.gov

`government.usgis_geo_dot_services.list` · `GET /services` · passed 3/3 live tests, ~244 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_geo_dot_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Wisconsin DOT Traffic Counts (geo.dot.gov)

`government.usgis_geo_dot_top1.get` · `GET /services/Hosted/Wisconsin_2018_PR/FeatureServer/0/query` · passed 3/3 live tests, ~596 ms

Wisconsin DOT Traffic Counts, published by geo.dot.gov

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
  "action": "government.usgis_geo_dot_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tennessee 2018 PR - Tennessee PR 2018 (geo.dot.gov)

`government.usgis_geo_dot_top2.get` · `GET /services/Hosted/Tennessee_2018_PR/FeatureServer/0/query` · passed 3/3 live tests, ~796 ms

Tennessee 2018 PR - Tennessee PR 2018, published by geo.dot.gov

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
  "action": "government.usgis_geo_dot_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ARNOLD KY 2019 - Kentucky (geo.dot.gov)

`government.usgis_geo_dot_top3.get` · `GET /services/Hosted/ARNOLD_KY_2019/FeatureServer/0/query` · passed 3/3 live tests, ~723 ms

ARNOLD KY 2019 - Kentucky, published by geo.dot.gov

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
  "action": "government.usgis_geo_dot_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://geo.dot.gov.

