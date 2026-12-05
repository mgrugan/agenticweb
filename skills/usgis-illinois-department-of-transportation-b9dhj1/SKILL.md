# Illinois Department of Transportation

Public records and map data published by Illinois Department of Transportation in the United States: Illinois Rivers, IPHAR shp, IllinoisCountiesCensusData.

- **Category:** government
- **Website:** https://services.arcgis.com/b9DHj1BjfdLLFv11/arcgis/rest/services
- **API:** https://services.arcgis.com/b9DHj1BjfdLLFv11/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Illinois Department of Transportation

`government.usgis_illinois_depar_services.list` · `GET /services` · passed 3/3 live tests, ~445 ms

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

### Illinois Rivers (Illinois Department of Transportation)

`government.usgis_illinois_depar_top1.get` · `GET /services/Illinois_Rivers/FeatureServer/0/query` · passed 3/3 live tests, ~139 ms

Rivers in Illinois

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

### IllinoisCountiesCensusData (Illinois Department of Transportation)

`government.usgis_illinois_depar_top3.get` · `GET /services/IllinoisCountiesCensusData/FeatureServer/0/query` · passed 3/3 live tests, ~182 ms

This data contains census totals by county from last census.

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

### Get rows from any data layer published by Illinois Department of Transportation

`government.usgis_illinois_depar_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~80 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Illinois_Rivers"` |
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
    "service": "Illinois_Rivers",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/IPHAR_shp/FeatureServer/0/query`: failed live test: site returned an error

