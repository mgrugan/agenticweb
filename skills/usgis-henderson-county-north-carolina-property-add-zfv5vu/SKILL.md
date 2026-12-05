# Henderson County North Carolina Property Addressing Division

Public records and map data published by Henderson County North Carolina Property Addressing Division in the United States: HCRS2023Calls WFL1, ESN ESNFireDistrict Dissolve.

- **Category:** government
- **Website:** https://services1.arcgis.com/ZfV5vUaX5QvLLBi9/arcgis/rest/services
- **API:** https://services1.arcgis.com/ZfV5vUaX5QvLLBi9/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Henderson County North Carolina Prope…

`government.usgis_henderson_coun_services.list` · `GET /services` · passed 3/3 live tests, ~169 ms

List the map data services published by Henderson County North Carolina Property Addressing Division

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_henderson_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### HCRS2023Calls WFL1 (Henderson County North Carolina Property Addressing Divis…

`government.usgis_henderson_coun_top1.get` · `GET /services/HCRS2023Calls_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~86 ms

HCRS 2023 Calls scrubbed for PII.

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
  "action": "government.usgis_henderson_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ESN ESNFireDistrict Dissolve (Henderson County North Carolina Property Addres…

`government.usgis_henderson_coun_top2.get` · `GET /services/ESN_ESNFireDistrict_Dissolve/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

Map of Emergency Service areas located in Henderson County North Carolina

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
  "action": "government.usgis_henderson_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Henderson County North Carolina Pro…

`government.usgis_henderson_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

Get rows from any data layer published by Henderson County North Carolina Property Addressing Division

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"HCRS2023Calls_WFL1"` |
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
  "action": "government.usgis_henderson_coun_rows.get",
  "inputs": {
    "service": "HCRS2023Calls_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

