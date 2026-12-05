# Colorado Parks and Wildlife

Public records and map data published by Colorado Parks and Wildlife in the United States: Colorado Springs Utilities Data, 3 Counties Boundary, Median Income.

- **Category:** government
- **Website:** https://services1.arcgis.com/82YxYqy3f0s2D9c4/arcgis/rest/services
- **API:** https://services1.arcgis.com/82YxYqy3f0s2D9c4/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Colorado Parks and Wildlife

`government.usgis_colorado_parks_services.list` · `GET /services` · passed 3/3 live tests, ~663 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_colorado_parks_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Median Income (Colorado Parks and Wildlife)

`government.usgis_colorado_parks_top3.get` · `GET /services/Median_Income/FeatureServer/0/query` · passed 3/3 live tests, ~135 ms

Colorado Springs by Census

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
  "action": "government.usgis_colorado_parks_top3.get",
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

- `/services/Colorado_Springs_Utilities_Data/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Find_Locations_in_Colorado_Counties/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

