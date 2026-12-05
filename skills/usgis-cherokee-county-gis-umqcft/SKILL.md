# Cherokee County GIS

Public records and map data published by Cherokee County GIS in the United States: Flood Hazards, CENTERLINES DISSOLVED, Parcels.

- **Category:** government
- **Website:** https://services5.arcgis.com/UmQCfTNQbyTzAV5N/arcgis/rest/services
- **API:** https://services5.arcgis.com/UmQCfTNQbyTzAV5N/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Cherokee County GIS

`government.usgis_cherokee_count_services.list` · `GET /services` · passed 3/3 live tests, ~194 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_cherokee_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/FloodHazards/FeatureServer/0/query`: failed live test: site returned an error
- `/services/CENTERLINES_DISSOLVED/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Parcels/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

