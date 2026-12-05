# U.S. Census Bureau

Public records and map data published by U.S. Census Bureau in the United States: Public Arts Trail, Syracuse TNT Areas, Syracuse City Boundary.

- **Category:** government
- **Website:** https://services.arcgis.com/uDTUpUPbk8X8mXwl/arcgis/rest/services
- **API:** https://services.arcgis.com/uDTUpUPbk8X8mXwl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Census Bureau

`government.usgis_u_s_census_bur_services.list` · `GET /services` · passed 3/3 live tests, ~4187 ms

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

### Public Arts Trail (U.S. Census Bureau)

`government.usgis_u_s_census_bur_top1.get` · `GET /services/Public_Arts_Trail/FeatureServer/0/query` · passed 3/3 live tests, ~159 ms

Public Arts Trail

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

### Get rows from any data layer published by U.S. Census Bureau

`government.usgis_u_s_census_bur_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~97 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Public_Arts_Trail"` |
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
    "service": "Public_Arts_Trail",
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

- `/services/Syracuse_TNT_Areas/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Syracuse_City_Boundary/FeatureServer/0/query`: failed live test: site returned an error

