# Stanislaus State CPFM GIS Team

Public records and map data published by Stanislaus State CPFM GIS Team in the United States: Covid 19 in Mexico WFL1, soil order, runoff 27.

- **Category:** government
- **Website:** https://services6.arcgis.com/rX5atNlsxFq7LIpv/arcgis/rest/services
- **API:** https://services6.arcgis.com/rX5atNlsxFq7LIpv/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Stanislaus State CPFM GIS Team

`government.usgis_stanislaus_sta_services.list` · `GET /services` · passed 3/3 live tests, ~1086 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_stanislaus_sta_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Covid 19 in Mexico WFL1 (Stanislaus State CPFM GIS Team)

`government.usgis_stanislaus_sta_top1.get` · `GET /services/Covid_19_in_Mexico_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~131 ms

123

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
  "action": "government.usgis_stanislaus_sta_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Soil order (Stanislaus State CPFM GIS Team)

`government.usgis_stanislaus_sta_top2.get` · `GET /services/soil_order/FeatureServer/0/query` · passed 3/3 live tests, ~169 ms

soil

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
  "action": "government.usgis_stanislaus_sta_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Runoff 27 (Stanislaus State CPFM GIS Team)

`government.usgis_stanislaus_sta_top3.get` · `GET /services/runoff_27_/FeatureServer/0/query` · passed 3/3 live tests, ~176 ms

runoff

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
  "action": "government.usgis_stanislaus_sta_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Stanislaus State CPFM GIS Team

`government.usgis_stanislaus_sta_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~87 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Covid_19_in_Mexico_WFL1"` |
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
  "action": "government.usgis_stanislaus_sta_rows.get",
  "inputs": {
    "service": "Covid_19_in_Mexico_WFL1",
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

