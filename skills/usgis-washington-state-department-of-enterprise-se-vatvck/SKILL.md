# Washington State Department of Enterprise Services

Public records and map data published by Washington State Department of Enterprise Services in the United States: Capitol Campus points, Capitol Campus Highway.

- **Category:** government
- **Website:** https://services9.arcgis.com/VatvCKAYJJVi8sva/arcgis/rest/services
- **API:** https://services9.arcgis.com/VatvCKAYJJVi8sva/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Washington State Department of Enterp…

`government.usgis_washington_sta_services.list` · `GET /services` · passed 3/3 live tests, ~136 ms

List the map data services published by Washington State Department of Enterprise Services

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_washington_sta_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Capitol Campus points (Washington State Department of Enterprise Services)

`government.usgis_washington_sta_top1.get` · `GET /services/Capitol_Campus_points/FeatureServer/0/query` · passed 3/3 live tests, ~75 ms

Data about features of interest on the Washington State Capitol Campus in Olympia, WA.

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
  "action": "government.usgis_washington_sta_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Capitol Campus Highway (Washington State Department of Enterprise Services)

`government.usgis_washington_sta_top2.get` · `GET /services/Capitol_Campus_Highway/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

The highway and freeway system providing access to the Washington State Capitol Campus.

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
  "action": "government.usgis_washington_sta_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Washington State Department of Ente…

`government.usgis_washington_sta_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~28 ms

Get rows from any data layer published by Washington State Department of Enterprise Services

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Capitol_Campus_points"` |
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
  "action": "government.usgis_washington_sta_rows.get",
  "inputs": {
    "service": "Capitol_Campus_points",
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

