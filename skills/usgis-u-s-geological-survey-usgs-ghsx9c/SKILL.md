# U.S. Geological Survey (USGS)

Public records and map data published by U.S. Geological Survey (USGS) in the United States: County-based COVID-19 Infographic Links, Kentucky State Boundary (Line), Kentucky City Hall Locations.

- **Category:** government
- **Website:** https://services3.arcgis.com/ghsX9CKghMvyYjBU/arcgis/rest/services
- **API:** https://services3.arcgis.com/ghsX9CKghMvyYjBU/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Geological Survey (USGS)

`government.usgis_u_s_geological_services.list` · `GET /services` · passed 3/3 live tests, ~452 ms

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

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/County_Infographic_Links/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Ky_State_Boundary/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Ky_DGI_CityHalls_WM_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

