# U.S. Census Bureau (USCB)

Public records and map data published by U.S. Census Bureau (USCB) in the United States: FIFA World Cup 2026 May Update WFL1, FIFA World Cup 2026 WFL1, all crimes view layer.

- **Category:** government
- **Website:** https://services.arcgis.com/8veDRDlhXWywYP3S/arcgis/rest/services
- **API:** https://services.arcgis.com/8veDRDlhXWywYP3S/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Census Bureau (USCB)

`government.usgis_u_s_census_bur_services.list` · `GET /services` · passed 3/3 live tests, ~1645 ms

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

### FIFA World Cup 2026 May Update WFL1 (U.S. Census Bureau (USCB))

`government.usgis_u_s_census_bur_top1.get` · `GET /services/FIFA_World_Cup_2026_May_Update_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~139 ms

FIFA World Cup 2026 May Update WFL1, published by U.S. Census Bureau (USCB)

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

### FIFA World Cup 2026 WFL1 (U.S. Census Bureau (USCB))

`government.usgis_u_s_census_bur_top2.get` · `GET /services/FIFA_World_Cup_2026_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~103 ms

This web map includes layers for stadiums, scheduled matches, fan festivals, team hotels, and team training sites associated with the upcoming FIFA World Cup in Summer 2026.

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

### Get rows from any data layer published by U.S. Census Bureau (USCB)

`government.usgis_u_s_census_bur_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~104 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"FIFA_World_Cup_2026_May_Update_WFL1"` |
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
  "action": "government.usgis_u_s_census_bur_rows.get",
  "inputs": {
    "service": "FIFA_World_Cup_2026_May_Update_WFL1",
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

- `/services/all_crimes_view_layer/FeatureServer/0/query`: failed live test: site returned an error

