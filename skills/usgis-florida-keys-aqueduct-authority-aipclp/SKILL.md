# Florida Keys Aqueduct Authority

Public records and map data published by Florida Keys Aqueduct Authority in the United States: New Flood Level Impacts (by feet), Current Flood Maps (2005), Draft Flood Zones.

- **Category:** government
- **Website:** https://services3.arcgis.com/aIpcLPHSEqH4LbLl/arcgis/rest/services
- **API:** https://services3.arcgis.com/aIpcLPHSEqH4LbLl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Florida Keys Aqueduct Authority

`government.usgis_florida_keys_a_services.list` · `GET /services` · passed 3/3 live tests, ~251 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_florida_keys_a_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### New Flood Level Impacts (by feet) (Florida Keys Aqueduct Authority)

`government.usgis_florida_keys_a_top1.get` · `GET /services/New_Flood_Level_Impacts/FeatureServer/0/query` · passed 3/3 live tests, ~76 ms

Impact of FEMA proposed new flood maps. Change in flood levels shown in feet. Blue buildings were previously within an "X" flood zone and didn't have flood levels established; so every change is an impact.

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
  "action": "government.usgis_florida_keys_a_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Current Flood Maps (2005) (Florida Keys Aqueduct Authority)

`government.usgis_florida_keys_a_top2.get` · `GET /services/D_FIRM_2019_08_11/FeatureServer/1/query` · passed 3/3 live tests, ~80 ms

FEMA 2005 Flood Maps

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
  "action": "government.usgis_florida_keys_a_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Draft Flood Zones (Florida Keys Aqueduct Authority)

`government.usgis_florida_keys_a_top3.get` · `GET /services/Draft_Flood_Zones/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

FEMA Draft Flood Maps for Key West, Florida released August 21, 2019.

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
  "action": "government.usgis_florida_keys_a_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Florida Keys Aqueduct Authority

`government.usgis_florida_keys_a_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~6 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"New_Flood_Level_Impacts"` |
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
  "action": "government.usgis_florida_keys_a_rows.get",
  "inputs": {
    "service": "New_Flood_Level_Impacts",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

