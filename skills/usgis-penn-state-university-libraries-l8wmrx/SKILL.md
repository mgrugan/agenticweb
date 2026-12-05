# Penn State University Libraries

Public records and map data published by Penn State University Libraries in the United States: Pennsylvania Historical Aerial Photography Inventory, StateCollege 1906 SanbornFireInsuranceMap Buildings, State College 1922 Sanborn Fire Insurance Map Buildi….

- **Category:** government
- **Website:** https://services3.arcgis.com/l8WMRXQvoma7xG3I/arcgis/rest/services
- **API:** https://services3.arcgis.com/l8WMRXQvoma7xG3I/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Penn State University Libraries

`government.usgis_penn_state_uni_services.list` · `GET /services` · passed 3/3 live tests, ~147 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_penn_state_uni_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Pennsylvania Historical Aerial Photography Inventory (Penn State University L…

`government.usgis_penn_state_uni_top1.get` · `GET /services/all_online3/FeatureServer/0/query` · passed 3/3 live tests, ~123 ms

Historical aerial photography for PA counties based on USDA data from summer 2017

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
  "action": "government.usgis_penn_state_uni_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Penn State University Libraries

`government.usgis_penn_state_uni_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~42 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"all_online3"` |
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
  "action": "government.usgis_penn_state_uni_rows.get",
  "inputs": {
    "service": "all_online3",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/StateCollege_1906_SanbornFireInsuranceMap_Buildings/FeatureServer/0/query`: failed live test: site returned an error
- `/services/StateCollege_1922_SanbornFireInsuranceMap_Buildings/FeatureServer/0/query`: failed live test: site returned an error

