# Manitoba Government

Public records and map data published by Manitoba Government in the United States: Manitoba Regional Health Authorities, Community Areas, Manitoba Health Districts.

- **Category:** government
- **Website:** https://services.arcgis.com/mMUesHYPkXjaFGfS/arcgis/rest/services
- **API:** https://services.arcgis.com/mMUesHYPkXjaFGfS/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Manitoba Government

`government.usgis_manitoba_gover_services.list` · `GET /services` · passed 3/3 live tests, ~616 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_manitoba_gover_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/Manitoba_Regional_Health_Authorities/FeatureServer/0/query`: failed live test: site returned an error
- `/services/bdy_wha_community_areas_py_shp/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Health_Districts/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

