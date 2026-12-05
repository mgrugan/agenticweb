# U.S. Census Bureau (USCB)

Public records and map data published by U.S. Census Bureau (USCB) in the United States: PAWG Situational Awareness Map WFL1, PAWG Mission History 2013 to 2019 WFL1, State Legislative Districts Lower Houses.

- **Category:** government
- **Website:** https://services9.arcgis.com/U0vgiXgwLpyQDfbW/arcgis/rest/services
- **API:** https://services9.arcgis.com/U0vgiXgwLpyQDfbW/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Census Bureau (USCB)

`government.usgis_u_s_census_bur_services.list` · `GET /services` · passed 3/3 live tests, ~467 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_census_bur_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PAWG Situational Awareness Map WFL1 (U.S. Census Bureau (USCB))

`government.usgis_u_s_census_bur_top1.get` · `GET /services/PAWG_Situational_Awareness_Map_WFL1/FeatureServer/66/query` · passed 3/3 live tests, ~128 ms

This map is a general purpose base map for Civil Air Patrol (CAP) Pennsylvania Wing (PAWG).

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
  "action": "government.usgis_u_s_census_bur_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PAWG Mission History 2013 to 2019 WFL1 (U.S. Census Bureau (USCB))

`government.usgis_u_s_census_bur_top2.get` · `GET /services/PAWG_Mission_History_2013_to_2019_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~74 ms

This map contains mission data for PAWG for 2013-2019. Data is overlaid on PA House and Senate Districts as it is tailored to showcase the significance of CAP missions in PA to the state Veterans Affairs & Emergency Preparedness Committee.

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
  "action": "government.usgis_u_s_census_bur_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Census Bureau (USCB)

`government.usgis_u_s_census_bur_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PAWG_Situational_Awareness_Map_WFL1"` |
| `layer` | yes | integer | `66` |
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
  "action": "government.usgis_u_s_census_bur_rows.get",
  "inputs": {
    "service": "PAWG_Situational_Awareness_Map_WFL1",
    "layer": 66,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

## Not used

- `/services/State_Legislative_Districts_Lower_Houses/FeatureServer/0/query`: failed live test: site returned an error

