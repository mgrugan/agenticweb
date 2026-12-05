# National Wetlands Inventory

Public records and map data published by National Wetlands Inventory in the United States: SEMCOG Communities, Michigan County Boundaries, GLWA Service Area.

- **Category:** government
- **Website:** https://services8.arcgis.com/oPzYIHLHP6C6pRlh/arcgis/rest/services
- **API:** https://services8.arcgis.com/oPzYIHLHP6C6pRlh/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by National Wetlands Inventory

`government.usgis_national_wetla_services.list` · `GET /services` · passed 3/3 live tests, ~224 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_national_wetla_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SEMCOG Communities (National Wetlands Inventory)

`government.usgis_national_wetla_top1.get` · `GET /services/SEMCOG_Communities/FeatureServer/46/query` · passed 3/3 live tests, ~103 ms

Used for regional planning and spatial analysis. However, this data was compiled primarily for use as a cartographic layer. There are known errors in the data, and the level of accuracy does not support detailed local analyses.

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
  "action": "government.usgis_national_wetla_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Michigan County Boundaries (National Wetlands Inventory)

`government.usgis_national_wetla_top2.get` · `GET /services/Michigan_County_Boundaries/FeatureServer/9/query` · passed 3/3 live tests, ~70 ms

This layer presents the counties (or county equivalents) in the state of Michigan: Macomb, Oakland, St. Clair, Wayne. This data was created in-house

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
  "action": "government.usgis_national_wetla_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GLWA Service Area (National Wetlands Inventory)

`government.usgis_national_wetla_top3.get` · `GET /services/GLWA_Service_Area/FeatureServer/8/query` · passed 3/3 live tests, ~92 ms

This data contains the Separated Sewer Area. This data was received.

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
  "action": "government.usgis_national_wetla_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by National Wetlands Inventory

`government.usgis_national_wetla_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~23 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SEMCOG_Communities"` |
| `layer` | yes | integer | `46` |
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
  "action": "government.usgis_national_wetla_rows.get",
  "inputs": {
    "service": "SEMCOG_Communities",
    "layer": 46,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

