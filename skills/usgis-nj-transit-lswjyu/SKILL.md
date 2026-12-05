# NJ Transit

Public records and map data published by NJ Transit in the United States: NJ Transit Bus Routes, NJ Transit Rail Stations.

- **Category:** government
- **Website:** https://services2.arcgis.com/lswjyu51B31ijq9v/arcgis/rest/services
- **API:** https://services2.arcgis.com/lswjyu51B31ijq9v/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NJ Transit

`government.usgis_nj_transit_lsw_services.list` · `GET /services` · passed 3/3 live tests, ~297 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nj_transit_lsw_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/NJ_Transit_Bus_Routes/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Tran_railroad_station_fgdc/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

