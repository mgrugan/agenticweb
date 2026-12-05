# CCGIS - Planning

Public records and map data published by CCGIS - Planning in the United States: Watersheds, Sewer Service Area, CFRiverMileBuffer.

- **Category:** government
- **Website:** https://services1.arcgis.com/ssJTvu2LI9qRE1oE/arcgis/rest/services
- **API:** https://services1.arcgis.com/ssJTvu2LI9qRE1oE/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by CCGIS - Planning

`government.usgis_ccgis_planning_services.list` · `GET /services` · passed 3/3 live tests, ~359 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ccgis_planning_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/Watersheds/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Sewer_Service_Area/FeatureServer/0/query`: failed live test: site returned an error
- `/services/RiverMileBuffer/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

