# Created by Cathy Poppenwimer (former AMC GIS Scientist).

Public records and map data published by Created by Cathy Poppenwimer (former AMC GIS Scientist). in the United States: Pennsylvania Highlands Federal and State Funding Resources, PA Highlands Boundary poly, PA Highlands Boundary background.

- **Category:** government
- **Website:** https://services9.arcgis.com/mxpFc8oFRyNIV03y/arcgis/rest/services
- **API:** https://services9.arcgis.com/mxpFc8oFRyNIV03y/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Created by Cathy Poppenwimer (former …

`government.usgis_created_by_cat_services.list` · `GET /services` · passed 3/3 live tests, ~592 ms

List the map data services published by Created by Cathy Poppenwimer (former AMC GIS Scientist).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_created_by_cat_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

## Not used

- `/services/Pennsylvania_Highlands_Federal_and_State_Funding_Resources/FeatureServer/0/query`: failed live test: site returned an error
- `/services/PA_Highlands_Boundary_poly/FeatureServer/0/query`: failed live test: site returned an error
- `/services/PA_Highlands_Boundary_background/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

