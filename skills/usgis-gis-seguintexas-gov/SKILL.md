# gis.seguintexas.gov

Public records and map data published by gis.seguintexas.gov in the United States: City Limits Open Data (Seguin, Texas), ETJ Open Data (Seguin, Texas), Park Boundary Open Data (Seguin, Texas).

- **Category:** government
- **Website:** https://gis.seguintexas.gov/arcgis/rest/services
- **API:** https://gis.seguintexas.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.seguintexas.gov

`government.usgis_gis_seguintexa_services.list` · `GET /services` · passed 3/3 live tests, ~55 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_seguintexa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Limits Open Data (Seguin, Texas) (gis.seguintexas.gov)

`government.usgis_gis_seguintexa_top1.get` · `GET /services/Data_Download/City_Limits_Open_Data/FeatureServer/0/query` · passed 3/3 live tests, ~394 ms

City of Seguin, Texas Open Data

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
  "action": "government.usgis_gis_seguintexa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ETJ Open Data (Seguin, Texas) (gis.seguintexas.gov)

`government.usgis_gis_seguintexa_top2.get` · `GET /services/Data_Download/Seguin_ETJ_Open_Data/FeatureServer/0/query` · passed 3/3 live tests, ~349 ms

City of Seguin, Texas Open Data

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
  "action": "government.usgis_gis_seguintexa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Park Boundary Open Data (Seguin, Texas) (gis.seguintexas.gov)

`government.usgis_gis_seguintexa_top3.get` · `GET /services/Data_Download/Park_Boundary_Open_Data/FeatureServer/0/query` · passed 3/3 live tests, ~322 ms

City of Seguin, Texas Open Data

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
  "action": "government.usgis_gis_seguintexa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.seguintexas.gov.

