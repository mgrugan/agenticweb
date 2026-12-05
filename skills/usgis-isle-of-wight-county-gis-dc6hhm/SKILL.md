# Isle of Wight County GIS

Public records and map data published by Isle of Wight County GIS in the United States: County Boundary, Chesapeake Bay Watershed Line, Chesapeake Bay Watershed.

- **Category:** government
- **Website:** https://services.arcgis.com/Dc6hhMQCpvLlOmSY/arcgis/rest/services
- **API:** https://services.arcgis.com/Dc6hhMQCpvLlOmSY/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Isle of Wight County GIS

`government.usgis_isle_of_wight_services.list` · `GET /services` · passed 3/3 live tests, ~236 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_isle_of_wight_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/Isle_of_Wight_County_Virginia/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Chesbay_Watershed_Line/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Chesapeake_Bay_Watershed_Isle_of_Wight_County_Virginia/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

