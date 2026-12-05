# Delaware County Regional Planning Commission

Public records and map data published by Delaware County Regional Planning Commission in the United States: BikeSidewalk, Street Centerlines, AuditorSubdivisions09062019.

- **Category:** government
- **Website:** https://services.arcgis.com/zYCuCd2rgFKGLIq3/arcgis/rest/services
- **API:** https://services.arcgis.com/zYCuCd2rgFKGLIq3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Delaware County Regional Planning Com…

`government.usgis_delaware_count_services.list` · `GET /services` · passed 3/3 live tests, ~188 ms

List the map data services published by Delaware County Regional Planning Commission

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_delaware_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### BikeSidewalk (Delaware County Regional Planning Commission)

`government.usgis_delaware_count_top1.get` · `GET /services/BikeSidewalk/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

Bike Routes and Sidewalks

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
  "action": "government.usgis_delaware_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Delaware County Regional Planning C…

`government.usgis_delaware_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~68 ms

Get rows from any data layer published by Delaware County Regional Planning Commission

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"BikeSidewalk"` |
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
  "action": "government.usgis_delaware_count_rows.get",
  "inputs": {
    "service": "BikeSidewalk",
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

## Not used

- `/services/Street_Centerlines/FeatureServer/0/query`: failed live test: site returned an error
- `/services/AuditorSubdivisions09062019/FeatureServer/0/query`: failed live test: site returned an error

