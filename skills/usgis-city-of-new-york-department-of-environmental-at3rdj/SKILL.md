# City of New York Department of Environmental Protection (DEP).

Public records and map data published by City of New York Department of Environmental Protection (DEP). in the United States: Business Improvement Districts, NYC Watersheds, MS4 DRAINAGE AREAS.

- **Category:** government
- **Website:** https://services.arcgis.com/at3rDjch5X7i9Bag/arcgis/rest/services
- **API:** https://services.arcgis.com/at3rDjch5X7i9Bag/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of New York Department of Enviro…

`government.usgis_city_of_new_yo_services.list` · `GET /services` · passed 3/3 live tests, ~420 ms

List the map data services published by City of New York Department of Environmental Protection (DEP).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_new_yo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MS4 DRAINAGE AREAS (City of New York Department of Environmental Protection (…

`government.usgis_city_of_new_yo_top3.get` · `GET /services/MS42020_DrainageAreas/FeatureServer/0/query` · passed 3/3 live tests, ~240 ms

2020 MS4 DRAINAGE AREAS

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
  "action": "government.usgis_city_of_new_yo_top3.get",
  "inputs": {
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

- `/services/Business_Improvement_Districts/FeatureServer/0/query`: failed live test: site returned an error
- `/services/NYC_Watershed/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

