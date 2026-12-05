# Miami-Dade County GIS Technical Support Group

Public records and map data published by Miami-Dade County GIS Technical Support Group in the United States: Evacuation Center Shelters Open, BBRC 2022 gdb, BBRC2023 gdb.

- **Category:** government
- **Website:** https://services.arcgis.com/8Pc9XBTAsYuxx9Ny/arcgis/rest/services
- **API:** https://services.arcgis.com/8Pc9XBTAsYuxx9Ny/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Miami-Dade County GIS Technical Suppo…

`government.usgis_miami_dade_cou_services.list` · `GET /services` · passed 3/3 live tests, ~2004 ms

List the map data services published by Miami-Dade County GIS Technical Support Group

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_miami_dade_cou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/EvacuationCenterShelters_Open/FeatureServer/0/query`: failed live test: site returned an error
- `/services/BBRC_2022_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/BBRC2023_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

