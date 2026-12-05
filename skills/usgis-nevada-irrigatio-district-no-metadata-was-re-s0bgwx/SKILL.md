# Nevada Irrigatio District. No Metadata was received from NID

Public records and map data published by Nevada Irrigatio District. No Metadata was received from NID in the United States: Boundaries, Vision Plan test WFL1, SLC Map for Survey WFL1.

- **Category:** government
- **Website:** https://services.arcgis.com/S0bgWxbY97XvuH2I/arcgis/rest/services
- **API:** https://services.arcgis.com/S0bgWxbY97XvuH2I/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Nevada Irrigatio District. No Metadat…

`government.usgis_nevada_irrigat_services.list` · `GET /services` · passed 3/3 live tests, ~768 ms

List the map data services published by Nevada Irrigatio District. No Metadata was received from NID

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nevada_irrigat_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Boundaries (Nevada Irrigatio District. No Metadata was received from NID)

`government.usgis_nevada_irrigat_top1.get` · `GET /services/Boundaries/FeatureServer/55/query` · passed 3/3 live tests, ~239 ms

Boundaries, published by Nevada Irrigatio District. No Metadata was received from NID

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
  "action": "government.usgis_nevada_irrigat_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Vision Plan test WFL1 (Nevada Irrigatio District. No Metadata was received fr…

`government.usgis_nevada_irrigat_top2.get` · `GET /services/Vision_Plan_test_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~192 ms

Web map test for Richmond dashboard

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
  "action": "government.usgis_nevada_irrigat_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SLC Map for Survey WFL1 (Nevada Irrigatio District. No Metadata was received …

`government.usgis_nevada_irrigat_top3.get` · `GET /services/SLC_Map_for_Survey_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~316 ms

SLC Map for Survey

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
  "action": "government.usgis_nevada_irrigat_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Nevada Irrigatio District. No Metad…

`government.usgis_nevada_irrigat_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~56 ms

Get rows from any data layer published by Nevada Irrigatio District. No Metadata was received from NID

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Boundaries"` |
| `layer` | yes | integer | `55` |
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
  "action": "government.usgis_nevada_irrigat_rows.get",
  "inputs": {
    "service": "Boundaries",
    "layer": 55,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

