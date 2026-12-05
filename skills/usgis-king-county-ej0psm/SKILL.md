# King County

Public records and map data published by King County in the United States: Septic and Group B Water System Records, Swimming beaches view, Swim beach temperature view.

- **Category:** government
- **Website:** https://services.arcgis.com/Ej0PsM5Aw677QF1W/arcgis/rest/services
- **API:** https://services.arcgis.com/Ej0PsM5Aw677QF1W/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by King County

`government.usgis_king_county_ej_services.list` · `GET /services` · passed 3/3 live tests, ~1981 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_king_county_ej_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/PHSepticDocs_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Swimming_beaches_view/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Swim_beach_temperature_view/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

