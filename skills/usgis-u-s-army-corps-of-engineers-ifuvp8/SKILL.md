# U.S. Army Corps of Engineers

Public records and map data published by U.S. Army Corps of Engineers in the United States: DASHBOARD DATA INFO WFL1, Cowassock Boundary G4, hurr inun MA.

- **Category:** government
- **Website:** https://services1.arcgis.com/IfuVp8XpJ1OMwkV3/arcgis/rest/services
- **API:** https://services1.arcgis.com/IfuVp8XpJ1OMwkV3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Army Corps of Engineers

`government.usgis_u_s_army_corps_services.list` · `GET /services` · passed 3/3 live tests, ~1527 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_army_corps_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### DASHBOARD DATA INFO WFL1 (U.S. Army Corps of Engineers)

`government.usgis_u_s_army_corps_top1.get` · `GET /services/DASHBOARD_DATA_INFO_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~171 ms

DASHBOARD DATA INFO WFL1, published by U.S. Army Corps of Engineers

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
  "action": "government.usgis_u_s_army_corps_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Army Corps of Engineers

`government.usgis_u_s_army_corps_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~73 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"DASHBOARD_DATA_INFO_WFL1"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_u_s_army_corps_rows.get",
  "inputs": {
    "service": "DASHBOARD_DATA_INFO_WFL1",
    "layer": 0,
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

- `/services/Cowassock_Boundary/FeatureServer/0/query`: failed live test: site returned an error
- `/services/hurr_inun__MA/FeatureServer/0/query`: failed live test: site returned an error

