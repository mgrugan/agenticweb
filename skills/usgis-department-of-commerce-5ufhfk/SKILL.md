# Department of Commerce

Public records and map data published by Department of Commerce in the United States: Alabama DSME Study Updated WFL1, Effect of Fracking on Population WFL1, Effect of Fracking on Poverty WFL1.

- **Category:** government
- **Website:** https://services.arcgis.com/5UFHFK7ZmWoapZj1/arcgis/rest/services
- **API:** https://services.arcgis.com/5UFHFK7ZmWoapZj1/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Department of Commerce

`government.usgis_department_of_services.list` · `GET /services` · passed 3/3 live tests, ~2111 ms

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

### Alabama DSME Study Updated WFL1 (Department of Commerce)

`government.usgis_department_of_top1.get` · `GET /services/Alabama_DSME_Study_Updated_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

Map showing DSME locations in Alabama, diabetes prevalence and access buffers.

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
  "action": "government.usgis_department_of_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Effect of Fracking on Population WFL1 (Department of Commerce)

`government.usgis_department_of_top2.get` · `GET /services/Effect_of_Fracking_on_Population_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~127 ms

Effect of fracking on population in Colorado by census tracts.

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

### Effect of Fracking on Poverty WFL1 (Department of Commerce)

`government.usgis_department_of_top3.get` · `GET /services/Effect_of_Fracking_on_Poverty_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~135 ms

Effect of fracking on Poverty in Colorado by census tracts.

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

### Get rows from any data layer published by Department of Commerce

`government.usgis_department_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~59 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Alabama_DSME_Study_Updated_WFL1"` |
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
  "action": "government.usgis_department_of_rows.get",
  "inputs": {
    "service": "Alabama_DSME_Study_Updated_WFL1",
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

