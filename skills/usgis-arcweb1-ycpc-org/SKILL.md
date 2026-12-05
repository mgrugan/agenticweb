# York County Planning Commission (YCPC)

Public records and map data published by York County Planning Commission (YCPC) in the United States: Streams, Parcels, Roads.

- **Category:** government
- **Website:** https://arcweb1.ycpc.org/server/rest/services
- **API:** https://arcweb1.ycpc.org/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by York County Planning Commission (YCPC)

`government.usgis_arcweb1_ycpc_services.list` · `GET /services` · passed 3/3 live tests, ~82 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arcweb1_ycpc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Streams (York County Planning Commission (YCPC))

`government.usgis_arcweb1_ycpc_top1.get` · `GET /services/OPEN_DATA/HYDRO_Streams/FeatureServer/0/query` · passed 3/3 live tests, ~1907 ms

Layer representing the streams of York County. Not to be used above 1:2400 scale.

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
  "action": "government.usgis_arcweb1_ycpc_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels (York County Planning Commission (YCPC))

`government.usgis_arcweb1_ycpc_top2.get` · `GET /services/OPEN_DATA/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

Parcel Layer for York County, Pennsylvania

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
  "action": "government.usgis_arcweb1_ycpc_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Roads (York County Planning Commission (YCPC))

`government.usgis_arcweb1_ycpc_top3.get` · `GET /services/OPEN_DATA/Roads/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

Roads layer for York County, Pennsylvania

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
  "action": "government.usgis_arcweb1_ycpc_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://arcweb1.ycpc.org.

