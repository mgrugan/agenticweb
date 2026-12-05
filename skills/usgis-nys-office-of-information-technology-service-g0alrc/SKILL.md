# NYS Office of Information Technology Services GIS Program Office (GPO)

Public records and map data published by NYS Office of Information Technology Services GIS Program Office (GPO) in the United States: NY counties coronavirus, NY counties base coronavirus, MA counties base coronavirus.

- **Category:** government
- **Website:** https://services6.arcgis.com/g0aLRCsb9E6XXVpC/arcgis/rest/services
- **API:** https://services6.arcgis.com/g0aLRCsb9E6XXVpC/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYS Office of Information Technology …

`government.usgis_nys_office_of_services.list` · `GET /services` · passed 3/3 live tests, ~124 ms

List the map data services published by NYS Office of Information Technology Services GIS Program Office (GPO)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nys_office_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services/ny_counties_coronavirus/FeatureServer/0/query`: failed live test: site returned an error
- `/services/ny_counties_shoreline/FeatureServer/0/query`: failed live test: site returned an error
- `/services/MA_county_shoreline/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

