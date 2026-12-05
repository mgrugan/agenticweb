# Sierra Nevada Conservancy (SNC)

Public records and map data published by Sierra Nevada Conservancy (SNC) in the United States: Tahoe-Central Sierra Initiative (TCSI), Sierra Nevada Conservancy Boundary (Previous), Sierra Nevada Conservancy Boundary.

- **Category:** government
- **Website:** https://services1.arcgis.com/sTaVXkn06Nqew9yU/arcgis/rest/services
- **API:** https://services1.arcgis.com/sTaVXkn06Nqew9yU/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Sierra Nevada Conservancy (SNC)

`government.usgis_sierra_nevada_services.list` · `GET /services` · passed 3/3 live tests, ~133 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_sierra_nevada_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tahoe-Central Sierra Initiative (TCSI) (Sierra Nevada Conservancy (SNC))

`government.usgis_sierra_nevada_top1.get` · `GET /services/Map4_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~103 ms

A feature layer of the Tahoe-Central Sierra Initiative.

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
  "action": "government.usgis_sierra_nevada_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sierra Nevada Conservancy Boundary (Previous) (Sierra Nevada Conservancy (SNC))

`government.usgis_sierra_nevada_top2.get` · `GET /services/SNC_Boundary_2_Repro/FeatureServer/0/query` · passed 3/3 live tests, ~113 ms

A feature layer of the Sierra Nevada Conservancy (SNC), State of California, boundary.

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
  "action": "government.usgis_sierra_nevada_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sierra Nevada Conservancy Boundary (Sierra Nevada Conservancy (SNC))

`government.usgis_sierra_nevada_top3.get` · `GET /services/Sierra_Nevada_Conservancy_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

A feature layer of the SNC boundary.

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
  "action": "government.usgis_sierra_nevada_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Sierra Nevada Conservancy (SNC)

`government.usgis_sierra_nevada_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~85 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Map4_WFL1"` |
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
  "action": "government.usgis_sierra_nevada_rows.get",
  "inputs": {
    "service": "Map4_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

