# Department of City Planning (DCP)

Public records and map data published by Department of City Planning (DCP) in the United States: Historic District, State Senate District, Community District.

- **Category:** government
- **Website:** https://services6.arcgis.com/yG5s3afENB5iO9fj/arcgis/rest/services
- **API:** https://services6.arcgis.com/yG5s3afENB5iO9fj/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Department of City Planning (DCP)

`government.usgis_department_of_services.list` · `GET /services` · passed 3/3 live tests, ~603 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_department_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services/HistoricDistrict_view/FeatureServer/0/query`: failed live test: site returned an error
- `/services/StateSenateDistrict_view/FeatureServer/0/query`: failed live test: site returned an error
- `/services/CommunityDistrict_view/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

