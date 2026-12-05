# WI Legislative Technology Services Bureau

Public records and map data published by WI Legislative Technology Services Bureau in the United States: Water Distribution Assets VIEW, Sanitary Sewer VIEW, Stormwater VIEW.

- **Category:** government
- **Website:** https://services8.arcgis.com/1vGw4uwtqJDFzWrg/arcgis/rest/services
- **API:** https://services8.arcgis.com/1vGw4uwtqJDFzWrg/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by WI Legislative Technology Services Bu…

`government.usgis_wi_legislative_services.list` · `GET /services` · passed 3/3 live tests, ~165 ms

List the map data services published by WI Legislative Technology Services Bureau

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wi_legislative_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Water Distribution Assets VIEW (WI Legislative Technology Services Bureau)

`government.usgis_wi_legislative_top1.get` · `GET /services/Water_Distribution_Assets_VIEW/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

Water Distribution System - updated 2024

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
  "action": "government.usgis_wi_legislative_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sanitary Sewer VIEW (WI Legislative Technology Services Bureau)

`government.usgis_wi_legislative_top2.get` · `GET /services/Sanitary_Sewer_VIEW/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

Sanitary Sewer System - updated 2024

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
  "action": "government.usgis_wi_legislative_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Stormwater VIEW (WI Legislative Technology Services Bureau)

`government.usgis_wi_legislative_top3.get` · `GET /services/Stormwater_VIEW/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

Stormwater system - updated 2024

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
  "action": "government.usgis_wi_legislative_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by WI Legislative Technology Services …

`government.usgis_wi_legislative_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

Get rows from any data layer published by WI Legislative Technology Services Bureau

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Water_Distribution_Assets_VIEW"` |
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
  "action": "government.usgis_wi_legislative_rows.get",
  "inputs": {
    "service": "Water_Distribution_Assets_VIEW",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

