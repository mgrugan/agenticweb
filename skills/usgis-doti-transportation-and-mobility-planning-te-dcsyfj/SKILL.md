# DOTI Transportation and Mobility Planning Team

Public records and map data published by DOTI Transportation and Mobility Planning Team in the United States: CU Anschutz Sustainability Features Map WFL1, TEI2, SPA DOJ WFL1.

- **Category:** government
- **Website:** https://services2.arcgis.com/dCsYFJc4LmrWU6hM/arcgis/rest/services
- **API:** https://services2.arcgis.com/dCsYFJc4LmrWU6hM/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by DOTI Transportation and Mobility Plan…

`government.usgis_doti_transport_services.list` · `GET /services` · passed 3/3 live tests, ~1196 ms

List the map data services published by DOTI Transportation and Mobility Planning Team

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_doti_transport_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CU Anschutz Sustainability Features Map WFL1 (DOTI Transportation and Mobilit…

`government.usgis_doti_transport_top1.get` · `GET /services/CU_Anschutz_Sustainability_Features_Map_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~217 ms

This map shows collection of sustainability-related assets and locations on the CU Anschutz campus.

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
  "action": "government.usgis_doti_transport_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TEI2 (DOTI Transportation and Mobility Planning Team)

`government.usgis_doti_transport_top2.get` · `GET /services/TEI2/FeatureServer/5/query` · passed 3/3 live tests, ~150 ms

TEI2, published by DOTI Transportation and Mobility Planning Team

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
  "action": "government.usgis_doti_transport_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SPA DOJ WFL1 (DOTI Transportation and Mobility Planning Team)

`government.usgis_doti_transport_top3.get` · `GET /services/SPA_DOJ_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~207 ms

SPA DOJ WFL1, published by DOTI Transportation and Mobility Planning Team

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
  "action": "government.usgis_doti_transport_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by DOTI Transportation and Mobility Pl…

`government.usgis_doti_transport_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~126 ms

Get rows from any data layer published by DOTI Transportation and Mobility Planning Team

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CU_Anschutz_Sustainability_Features_Map_WFL1"` |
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
  "action": "government.usgis_doti_transport_rows.get",
  "inputs": {
    "service": "CU_Anschutz_Sustainability_Features_Map_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

