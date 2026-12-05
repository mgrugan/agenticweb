# Illinois Department of Revenue

Public records and map data published by Illinois Department of Revenue in the United States: Business Interruption Grant Disproportionately Impacted Areas, ICC - Railroad Crossings FL, Illinois Cannabis Disproportionately Impacted Areas.

- **Category:** government
- **Website:** https://services5.arcgis.com/0JZBOQZwAJvlvClt/arcgis/rest/services
- **API:** https://services5.arcgis.com/0JZBOQZwAJvlvClt/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Illinois Department of Revenue

`government.usgis_illinois_depar_services.list` · `GET /services` · passed 3/3 live tests, ~405 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_illinois_depar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Business Interruption Grant Disproportionately Impacted Areas (Illinois Depar…

`government.usgis_illinois_depar_top1.get` · `GET /services/Disproportionately_Impacted_Areas/FeatureServer/0/query` · passed 3/3 live tests, ~150 ms

Zip codes for Disproportionately Impacted Areas for the Business Interruption Grant program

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
  "action": "government.usgis_illinois_depar_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ICC - Railroad Crossings FL (Illinois Department of Revenue)

`government.usgis_illinois_depar_top2.get` · `GET /services/ICC_RailroadCrossings/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

Railroad Crossings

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
  "action": "government.usgis_illinois_depar_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Illinois Cannabis Disproportionately Impacted Areas (Illinois Department of R…

`government.usgis_illinois_depar_top3.get` · `GET /services/DCEO_CannabisDisproportionatelyImpactedAreas/FeatureServer/0/query` · passed 3/3 live tests, ~165 ms

Disproportionately Impacted Areas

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
  "action": "government.usgis_illinois_depar_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Illinois Department of Revenue

`government.usgis_illinois_depar_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~37 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Disproportionately_Impacted_Areas"` |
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
  "action": "government.usgis_illinois_depar_rows.get",
  "inputs": {
    "service": "Disproportionately_Impacted_Areas",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

