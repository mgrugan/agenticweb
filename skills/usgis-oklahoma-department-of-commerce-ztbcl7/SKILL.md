# Oklahoma Department of Commerce

Public records and map data published by Oklahoma Department of Commerce in the United States: EZ Grandfathered, Federal Opportunity Zones, Priority Enterprise Zones.

- **Category:** government
- **Website:** https://services5.arcgis.com/ZTbCl7IqVy1LQh5d/arcgis/rest/services
- **API:** https://services5.arcgis.com/ZTbCl7IqVy1LQh5d/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Oklahoma Department of Commerce

`government.usgis_oklahoma_depar_services.list` · `GET /services` · passed 3/3 live tests, ~826 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_oklahoma_depar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/EZ_Grandfathered/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Fed_OZ_2015_Tracts/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Priority_Enterprise_Zones/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

