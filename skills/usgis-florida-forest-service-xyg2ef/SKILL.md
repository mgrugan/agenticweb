# Florida Forest Service

Public records and map data published by Florida Forest Service in the United States: ACTIVE OBA PTS, Florida State Forests 2021 View, FFS District and Florida County Boundaries.

- **Category:** government
- **Website:** https://services3.arcgis.com/XYg2eF8UuxZVuVmF/arcgis/rest/services
- **API:** https://services3.arcgis.com/XYg2eF8UuxZVuVmF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Florida Forest Service

`government.usgis_florida_forest_services.list` · `GET /services` · passed 3/3 live tests, ~140 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_florida_forest_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Florida State Forests 2021 View (Florida Forest Service)

`government.usgis_florida_forest_top2.get` · `GET /services/Florida_State_Forests_2021_View/FeatureServer/23/query` · passed 3/3 live tests, ~105 ms

View layer of FFS State Forests from 2021 State Forest Geodatabases. Separate View layer intended for Public View.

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
  "action": "government.usgis_florida_forest_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FFS District and Florida County Boundaries (Florida Forest Service)

`government.usgis_florida_forest_top3.get` · `GET /services/FFS_District_and_Florida_County_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

FFS District Florida County Boundaries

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
  "action": "government.usgis_florida_forest_top3.get",
  "inputs": {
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

- `/services/ACTIVE_OBA_PTS/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

