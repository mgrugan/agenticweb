# gisdata.alleghenycounty.us

Public records and map data published by gisdata.alleghenycounty.us in the United States: Allegheny County Addressing Street Centerlines, Allegheny County DPW Maintenance Districts, Allegheny County Parcel Boundaries.

- **Category:** government
- **Website:** https://gisdata.alleghenycounty.us/arcgis/rest/services
- **API:** https://gisdata.alleghenycounty.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gisdata.alleghenycounty.us

`government.usgis_gisdata_allegh_services.list` · `GET /services` · passed 3/3 live tests, ~61 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisdata_allegh_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Allegheny County Addressing Street Centerlines (gisdata.alleghenycounty.us)

`government.usgis_gisdata_allegh_top1.get` · `GET /services/Addressing/Addressing_Centerlines/MapServer/0/query` · passed 3/3 live tests, ~81 ms

Allegheny County Addressing Street Centerlines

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
  "action": "government.usgis_gisdata_allegh_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Allegheny County DPW Maintenance Districts (gisdata.alleghenycounty.us)

`government.usgis_gisdata_allegh_top2.get` · `GET /services/DPW/DPW_Districts/MapServer/0/query` · passed 3/3 live tests, ~122 ms

Allegheny County Department of Public Works Maintenance District Boundaries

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
  "action": "government.usgis_gisdata_allegh_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Allegheny County Parcel Boundaries (gisdata.alleghenycounty.us)

`government.usgis_gisdata_allegh_top3.get` · `GET /services/OPENDATA/Parcels/MapServer/0/query` · passed 3/3 live tests, ~56 ms

Allegheny County Parcel Boundaries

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
  "action": "government.usgis_gisdata_allegh_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisdata.alleghenycounty.us.

