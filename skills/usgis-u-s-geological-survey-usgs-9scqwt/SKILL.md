# U.S. Geological Survey (USGS)

Public records and map data published by U.S. Geological Survey (USGS) in the United States: Parcels2024, Georgia Militia Districts, FINAL PROP COM DISTRICTS 2020.

- **Category:** government
- **Website:** https://services.arcgis.com/9scQWTgPOi3GxJRr/arcgis/rest/services
- **API:** https://services.arcgis.com/9scQWTgPOi3GxJRr/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Geological Survey (USGS)

`government.usgis_u_s_geological_services.list` · `GET /services` · passed 3/3 live tests, ~283 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_geological_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/Parcels2024/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Georgia_Militia_Districts/FeatureServer/0/query`: failed live test: site returned an error
- `/services/FINAL_PROP_COM_DISTRICTS_2020/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

