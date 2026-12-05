# Cerro Gordo County Iowa Engineer's Office

Public records and map data published by Cerro Gordo County Iowa Engineer's Office in the United States: Administrative and Election Bondaries Feature Service, Sheriff Tools Feature Layer, Drainage District Feature Service.

- **Category:** government
- **Website:** https://services7.arcgis.com/qyyoWTywHfayX67L/arcgis/rest/services
- **API:** https://services7.arcgis.com/qyyoWTywHfayX67L/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Cerro Gordo County Iowa Engineer's Of…

`government.usgis_cerro_gordo_co_services.list` · `GET /services` · passed 3/3 live tests, ~199 ms

List the map data services published by Cerro Gordo County Iowa Engineer's Office

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_cerro_gordo_co_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/Election_Bondaries/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Sheriff_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Drainage_Districts_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

