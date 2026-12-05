# Los Angeles County Department of Regional Planning GIS Section

Public records and map data published by Los Angeles County Department of Regional Planning GIS Section in the United States: RSI Decibel Contours, GeneralPlan.

- **Category:** government
- **Website:** https://services9.arcgis.com/NtAn3q92p40X6z9O/arcgis/rest/services
- **API:** https://services9.arcgis.com/NtAn3q92p40X6z9O/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Los Angeles County Department of Regi…

`government.usgis_los_angeles_co_services.list` · `GET /services` · passed 3/3 live tests, ~203 ms

List the map data services published by Los Angeles County Department of Regional Planning GIS Section

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_los_angeles_co_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### RSI Decibel Contours (Los Angeles County Department of Regional Planning GIS …

`government.usgis_los_angeles_co_top1.get` · `GET /services/COES_RSI_Decibel_Contours/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

Identifies noise contours within the Airport Influence Area in the county that are under the authority of the Airport Land Use Commission (ALUC). The ALUC is...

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
  "action": "government.usgis_los_angeles_co_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GeneralPlan (Los Angeles County Department of Regional Planning GIS Section)

`government.usgis_los_angeles_co_top2.get` · `GET /services/GeneralPlan/FeatureServer/4/query` · passed 3/3 live tests, ~77 ms

The General Plan serves as a blueprint for future growth and development, prescribing policy goals and objectives to shape and guide the development of the City. It serves as a comprehensive policy document that informs future land use decisions, establishes land use designations and policies that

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
  "action": "government.usgis_los_angeles_co_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Los Angeles County Department of Re…

`government.usgis_los_angeles_co_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

Get rows from any data layer published by Los Angeles County Department of Regional Planning GIS Section

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"COES_RSI_Decibel_Contours"` |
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
  "action": "government.usgis_los_angeles_co_rows.get",
  "inputs": {
    "service": "COES_RSI_Decibel_Contours",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

