# Santa Barbara County Clerk-Recorder-Assessor Mapping Department

Public records and map data published by Santa Barbara County Clerk-Recorder-Assessor Mapping Department in the United States: Emergency shelters COVID 19, City, Recovery Status.

- **Category:** government
- **Website:** https://services9.arcgis.com/ztLwtMXzJMy86yJE/arcgis/rest/services
- **API:** https://services9.arcgis.com/ztLwtMXzJMy86yJE/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Santa Barbara County Clerk-Recorder-A…

`government.usgis_santa_barbara_services.list` · `GET /services` · passed 3/3 live tests, ~244 ms

List the map data services published by Santa Barbara County Clerk-Recorder-Assessor Mapping Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_santa_barbara_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

## Not used

- `/services/Emergency_shelters_COVID_19/FeatureServer/0/query`: failed live test: site returned an error
- `/services/City/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Recovery_Status/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

