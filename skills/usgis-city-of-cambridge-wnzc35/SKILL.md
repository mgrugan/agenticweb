# City of Cambridge

Public records and map data published by City of Cambridge in the United States: City Boundary, Address Points, State Rep Districts.

- **Category:** government
- **Website:** https://services1.arcgis.com/WnzC35krSYGuYov4/arcgis/rest/services
- **API:** https://services1.arcgis.com/WnzC35krSYGuYov4/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Cambridge

`government.usgis_city_of_cambri_services.list` · `GET /services` · passed 3/3 live tests, ~473 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_cambri_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### State Rep Districts (City of Cambridge)

`government.usgis_city_of_cambri_top3.get` · `GET /services/State_Rep_Districts/FeatureServer/3/query` · passed 3/3 live tests, ~147 ms

This polygon layer contains the six elective districts for state legislators who represent Cambridge in the Massachusetts House of Representatives, effective for elections occurring on or after January 1, 2022.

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
  "action": "government.usgis_city_of_cambri_top3.get",
  "inputs": {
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

- `/services/BOUNDARY_CityBoundary_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Address_Points/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

