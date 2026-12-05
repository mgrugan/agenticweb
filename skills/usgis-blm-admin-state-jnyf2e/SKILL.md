# BLM Admin State

Public records and map data published by BLM Admin State in the United States: EasternHemlockProject NationalForests, Abandoned Orphaned Wells Public Land Open Access, BLM Natl GTLF Public Motorized Roads 2295269341166586247.

- **Category:** government
- **Website:** https://services5.arcgis.com/jnYf2Emqbv8T64a0/arcgis/rest/services
- **API:** https://services5.arcgis.com/jnYf2Emqbv8T64a0/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by BLM Admin State

`government.usgis_blm_admin_stat_services.list` · `GET /services` · passed 3/3 live tests, ~284 ms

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

### EasternHemlockProject NationalForests (BLM Admin State)

`government.usgis_blm_admin_stat_top1.get` · `GET /services/EasternHemlockProject_NationalForests/FeatureServer/1/query` · passed 3/3 live tests, ~93 ms

National Forest boundaries for the Eastern Hemlock project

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
  "action": "government.usgis_blm_admin_stat_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by BLM Admin State

`government.usgis_blm_admin_stat_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~37 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"EasternHemlockProject_NationalForests"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_blm_admin_stat_rows.get",
  "inputs": {
    "service": "EasternHemlockProject_NationalForests",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/Abandoned_Orphaned_Wells_Public_Land_Open_Access/FeatureServer/0/query`: failed live test: site returned an error
- `/services/BLM_Natl_GTLF_Public_Motorized_Roads_2295269341166586247/FeatureServer/0/query`: failed live test: site returned an error

