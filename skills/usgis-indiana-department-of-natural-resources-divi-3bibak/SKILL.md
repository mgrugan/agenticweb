# Indiana Department of Natural Resources Division of Outdoor Recreation

Public records and map data published by Indiana Department of Natural Resources Division of Outdoor Recreation in the United States: BroadBandINDynamic, WAYEO ExploratoryWebMap WFL1, NLC Broadband Funded Blocks 20191121.

- **Category:** government
- **Website:** https://services6.arcgis.com/3BIBAkkTYicFwv1e/arcgis/rest/services
- **API:** https://services6.arcgis.com/3BIBAkkTYicFwv1e/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Indiana Department of Natural Resourc…

`government.usgis_indiana_depart_services.list` · `GET /services` · passed 3/3 live tests, ~130 ms

List the map data services published by Indiana Department of Natural Resources Division of Outdoor Recreation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_indiana_depart_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### BroadBandINDynamic (Indiana Department of Natural Resources Division of Outdo…

`government.usgis_indiana_depart_top1.get` · `GET /services/BroadBandINDynamic/FeatureServer/0/query` · passed 3/3 live tests, ~115 ms

broadband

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
  "action": "government.usgis_indiana_depart_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WAYEO ExploratoryWebMap WFL1 (Indiana Department of Natural Resources Divisio…

`government.usgis_indiana_depart_top2.get` · `GET /services/WAYEO_ExploratoryWebMap_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~210 ms

Web map to be used with the WAYEO application. Data is sourced from SVRS, U.S. Census Bureau TIGER/Line databases, and existing WAYEO features.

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
  "action": "government.usgis_indiana_depart_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Indiana Department of Natural Resou…

`government.usgis_indiana_depart_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

Get rows from any data layer published by Indiana Department of Natural Resources Division of Outdoor Recreation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"BroadBandINDynamic"` |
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
  "action": "government.usgis_indiana_depart_rows.get",
  "inputs": {
    "service": "BroadBandINDynamic",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services/NLC_Broadband_Funded_Blocks_20191121/FeatureServer/0/query`: failed live test: site returned an error

