# Snohomish County Enhanced 911 Office

Public records and map data published by Snohomish County Enhanced 911 Office in the United States: Street Centerlines, Cities in Snohomish County, Driveways.

- **Category:** government
- **Website:** https://services7.arcgis.com/JL4XvjbjMVWH4R8h/arcgis/rest/services
- **API:** https://services7.arcgis.com/JL4XvjbjMVWH4R8h/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Snohomish County Enhanced 911 Office

`government.usgis_snohomish_coun_services.list` · `GET /services` · passed 3/3 live tests, ~578 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_snohomish_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/Street_Centerlines/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Cities_Snoco/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Driveways/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

