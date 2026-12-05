# Maricopa Association of Governments (MAG) and the MAG member agencies

Public records and map data published by Maricopa Association of Governments (MAG) and the MAG member agencies in the United States: Arizona Schools, Arizona American Community Survey 2023, Freeways in Maricopa and Pinal Counties, Arizona.

- **Category:** government
- **Website:** https://services1.arcgis.com/MdyCMZnX1raZ7TS3/arcgis/rest/services
- **API:** https://services1.arcgis.com/MdyCMZnX1raZ7TS3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Maricopa Association of Governments (…

`government.usgis_maricopa_assoc_services.list` · `GET /services` · passed 3/3 live tests, ~195 ms

List the map data services published by Maricopa Association of Governments (MAG) and the MAG member agencies

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maricopa_assoc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/Schools_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Arizona_ACS_2023_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/MAG_Freeways/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

