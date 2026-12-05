# U.S. Census Bureau (USCB)

Public records and map data published by U.S. Census Bureau (USCB) in the United States: StateHouseDistNames, StateSenateDistrict.

- **Category:** government
- **Website:** https://services3.arcgis.com/BlhGIwGGcRhGcWF6/arcgis/rest/services
- **API:** https://services3.arcgis.com/BlhGIwGGcRhGcWF6/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Census Bureau (USCB)

`government.usgis_u_s_census_bur_services.list` · `GET /services` · passed 3/3 live tests, ~143 ms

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

### StateHouseDistNames (U.S. Census Bureau (USCB))

`government.usgis_u_s_census_bur_top1.get` · `GET /services/StateHouseDistNames/FeatureServer/2/query` · passed 3/3 live tests, ~96 ms

This feature layer, utilizing National Geospatial Data Asset (NGDA) data from the U.S. Census Bureau, displays State Legislative Districts (SLDs) in the lower houses of state legislatures in the United States.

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

### StateSenateDistrict (U.S. Census Bureau (USCB))

`government.usgis_u_s_census_bur_top2.get` · `GET /services/StateSenateDistrict/FeatureServer/46/query` · passed 3/3 live tests, ~94 ms

This feature layer, utilizing National Geospatial Data Asset (NGDA) data from the U.S. Census Bureau, displays State Legislative Districts (SLDs) in the upper houses of state legislatures in the United States.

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

`government.usgis_u_s_census_bur_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"StateHouseDistNames"` |
| `layer` | yes | integer | `2` |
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
    "service": "StateHouseDistNames",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

