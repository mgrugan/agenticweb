# Clarksville-Montgomery County Regional Planning Commission

Public records and map data published by Clarksville-Montgomery County Regional Planning Commission in the United States: Clarksville City Limits, City Wards, GrowthPlan2040.

- **Category:** government
- **Website:** https://services8.arcgis.com/bsMxxAoaPLw5EHPS/arcgis/rest/services
- **API:** https://services8.arcgis.com/bsMxxAoaPLw5EHPS/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Clarksville-Montgomery County Regiona…

`government.usgis_clarksville_mo_services.list` · `GET /services` · passed 3/3 live tests, ~144 ms

List the map data services published by Clarksville-Montgomery County Regional Planning Commission

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_clarksville_mo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Clarksville City Limits (Clarksville-Montgomery County Regional Planning Comm…

`government.usgis_clarksville_mo_top1.get` · `GET /services/Clarksville_City_Limits/FeatureServer/1/query` · passed 3/3 live tests, ~766 ms

This polygon layer represents the incorporated area of the City of Clarksville, Tennessee as of December 5, 2020.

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
  "action": "government.usgis_clarksville_mo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Wards (Clarksville-Montgomery County Regional Planning Commission)

`government.usgis_clarksville_mo_top2.get` · `GET /services/City_Wards/FeatureServer/0/query` · passed 3/3 live tests, ~62 ms

This polygon layer is a representation of the City of Clarksville Council Wards as of December 5, 2020.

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
  "action": "government.usgis_clarksville_mo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Clarksville-Montgomery County Regio…

`government.usgis_clarksville_mo_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~43 ms

Get rows from any data layer published by Clarksville-Montgomery County Regional Planning Commission

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Clarksville_City_Limits"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_clarksville_mo_rows.get",
  "inputs": {
    "service": "Clarksville_City_Limits",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

## Not used

- `/services/GrowthPlan2040/FeatureServer/0/query`: failed live test: site returned an error

