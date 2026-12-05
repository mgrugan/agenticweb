# Lenawee County Michigan

Public records and map data published by Lenawee County Michigan in the United States: Lenawee Parcels Public, Lenawee County Townships Pubic, Lenawee Parcel Landhooks Public.

- **Category:** government
- **Website:** https://services6.arcgis.com/mjEvhc9AE3ceAXtG/arcgis/rest/services
- **API:** https://services6.arcgis.com/mjEvhc9AE3ceAXtG/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Lenawee County Michigan

`government.usgis_lenawee_county_services.list` · `GET /services` · passed 3/3 live tests, ~240 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_lenawee_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services/Lenawee_Parcels_Public/FeatureServer/2/query`: failed live test: site returned an error
- `/services/Lenawee_County_Townships_Pubic/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Lenawee_County_Parcel_Landhooks_Public/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

