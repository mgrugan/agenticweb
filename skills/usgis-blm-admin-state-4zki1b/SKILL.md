# BLM Admin State

Public records and map data published by BLM Admin State in the United States: California Protected Areas Database 2024a - Units, California Protected Areas Database 2024a - SuperUnits, We Are All Connected Wildlife Corridors Crossings WF….

- **Category:** government
- **Website:** https://services1.arcgis.com/4ZKi1B1zTblbwgWB/arcgis/rest/services
- **API:** https://services1.arcgis.com/4ZKi1B1zTblbwgWB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by BLM Admin State

`government.usgis_blm_admin_stat_services.list` · `GET /services` · passed 3/3 live tests, ~292 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_blm_admin_stat_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### We Are All Connected Wildlife Corridors Crossings WFL1 (BLM Admin State)

`government.usgis_blm_admin_stat_top3.get` · `GET /services/We_Are_All_Connected__Wildlife_Corridors___Crossings_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

Petaluma & South Sonoma Co. Prepared by Susan Kirks, Naturalist, PLAN

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_blm_admin_stat_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/cpad_2024a_unitsgdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/cpad_2024a_superunitsgdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

