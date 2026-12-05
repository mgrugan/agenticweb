# Montgomery County MD Department of Environmental Protection

Public records and map data published by Montgomery County MD Department of Environmental Protection in the United States: DTE Sidewalk Program Map BETA WFL1, DEP Watersheds (MD 8-DIG), Preliminary FEMA FP Delineation Montgomery County MD WFL1.

- **Category:** government
- **Website:** https://services.arcgis.com/hdlG36cOubTzNDBb/arcgis/rest/services
- **API:** https://services.arcgis.com/hdlG36cOubTzNDBb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Montgomery County MD Department of En…

`government.usgis_montgomery_cou_services.list` · `GET /services` · passed 3/3 live tests, ~1010 ms

List the map data services published by Montgomery County MD Department of Environmental Protection

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_montgomery_cou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### DTE Sidewalk Program Map BETA WFL1 (Montgomery County MD Department of Enviro…

`government.usgis_montgomery_cou_top1.get` · `GET /services/DTE_Sidewalk_Program_Map_BETA_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~212 ms

Locations where sidewalk requests have been made. Includes various items of interest and boundaries.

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
  "action": "government.usgis_montgomery_cou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Preliminary FEMA FP Delineation Montgomery County MD WFL1 (Montgomery County …

`government.usgis_montgomery_cou_top3.get` · `GET /services/Preliminary_FEMA_FP_Delineation_Montgomery_County_MD_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~226 ms

This layer contains information that allows users to view preliminary Flood Insurance Rate Maps (FIRMs) for Montgomery County, Maryland.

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
  "action": "government.usgis_montgomery_cou_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Montgomery County MD Department of …

`government.usgis_montgomery_cou_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~68 ms

Get rows from any data layer published by Montgomery County MD Department of Environmental Protection

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"DTE_Sidewalk_Program_Map_BETA_WFL1"` |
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
  "action": "government.usgis_montgomery_cou_rows.get",
  "inputs": {
    "service": "DTE_Sidewalk_Program_Map_BETA_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/County_SDE_Watersheds_8DIG/FeatureServer/0/query`: failed live test: site returned an error

