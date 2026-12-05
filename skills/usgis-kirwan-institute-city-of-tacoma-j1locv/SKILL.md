# Kirwan Institute & City of Tacoma

Public records and map data published by Kirwan Institute & City of Tacoma in the United States: REDUX AU 20 WFL1, Seems to have all the non-raster features, TacomaForeclosureFinal.

- **Category:** government
- **Website:** https://services3.arcgis.com/J1Locv0GPOt6yBRR/arcgis/rest/services
- **API:** https://services3.arcgis.com/J1Locv0GPOt6yBRR/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Kirwan Institute & City of Tacoma

`government.usgis_kirwan_institu_services.list` · `GET /services` · passed 3/3 live tests, ~1473 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_kirwan_institu_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### REDUX AU 20 WFL1 (Kirwan Institute & City of Tacoma)

`government.usgis_kirwan_institu_top1.get` · `GET /services/REDUX_AU_20_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

Review and addendum to previous project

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
  "action": "government.usgis_kirwan_institu_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Seems to have all the non-raster features (Kirwan Institute & City of Tacoma)

`government.usgis_kirwan_institu_top2.get` · `GET /services/Boothbay_Region_WFL1/FeatureServer/24/query` · passed 3/3 live tests, ~140 ms

A representation of places of interest in the towns of Boothbay, Boothbay Harbor and Southport, Maine.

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
  "action": "government.usgis_kirwan_institu_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TacomaForeclosureFinal (Kirwan Institute & City of Tacoma)

`government.usgis_kirwan_institu_top3.get` · `GET /services/TacomaForeclosureFinal/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

This is a shape file from all the foreclosure list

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
  "action": "government.usgis_kirwan_institu_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Kirwan Institute & City of Tacoma

`government.usgis_kirwan_institu_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~29 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"REDUX_AU_20_WFL1"` |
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
  "action": "government.usgis_kirwan_institu_rows.get",
  "inputs": {
    "service": "REDUX_AU_20_WFL1",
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

