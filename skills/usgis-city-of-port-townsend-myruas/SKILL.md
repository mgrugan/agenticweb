# City of Port Townsend

Public records and map data published by City of Port Townsend in the United States: PTFeatures, Base, Multifamily Tax Exemption Program.

- **Category:** government
- **Website:** https://services2.arcgis.com/myRUAsa84ahaMBXL/arcgis/rest/services
- **API:** https://services2.arcgis.com/myRUAsa84ahaMBXL/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Port Townsend

`government.usgis_city_of_port_t_services.list` · `GET /services` · passed 3/3 live tests, ~532 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_port_t_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/PTFeatures/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Base/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Multifamily_Tax_Exemption_Program/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

