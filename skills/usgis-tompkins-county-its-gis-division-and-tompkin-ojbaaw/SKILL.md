# Tompkins County ITS-GIS Division and Tompkins County BOE

Public records and map data published by Tompkins County ITS-GIS Division and Tompkins County BOE in the United States: Tompkins County Natural Resources Inventory, Stream Buffers, Address gdb.

- **Category:** government
- **Website:** https://services.arcgis.com/oJbAAWNInLrxvF0A/arcgis/rest/services
- **API:** https://services.arcgis.com/oJbAAWNInLrxvF0A/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Tompkins County ITS-GIS Division and …

`government.usgis_tompkins_count_services.list` · `GET /services` · passed 3/3 live tests, ~641 ms

List the map data services published by Tompkins County ITS-GIS Division and Tompkins County BOE

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_tompkins_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/Tompkins_County_NRI/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Stream_Buffers/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Address_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

