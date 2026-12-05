# Washington County Assessor's Office

Public records and map data published by Washington County Assessor's Office in the United States: Sewer Main, Water Main, Sewer Appurtenances.

- **Category:** government
- **Website:** https://services9.arcgis.com/QRmTMEqtRjkZ85qX/arcgis/rest/services
- **API:** https://services9.arcgis.com/QRmTMEqtRjkZ85qX/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Washington County Assessor's Office

`government.usgis_washington_cou_services.list` · `GET /services` · passed 3/3 live tests, ~240 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_washington_cou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

## Not used

- `/services/Sewer_Main/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Water_Main/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Sewer_Appurtenances/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

