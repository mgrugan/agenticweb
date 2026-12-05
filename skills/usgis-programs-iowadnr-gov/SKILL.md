# Iowa DNR

Public records and map data published by Iowa DNR in the United States: Sinkholes of Iowa, Recreation Lands, Trout Streams.

- **Category:** government
- **Website:** https://programs.iowadnr.gov/geospatial/rest/services
- **API:** https://programs.iowadnr.gov/geospatial/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Iowa DNR

`government.usgis_programs_iowad_services.list` · `GET /services` · passed 3/3 live tests, ~391 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_programs_iowad_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Sinkholes of Iowa (Iowa DNR)

`government.usgis_programs_iowad_top1.get` · `GET /services/Geology/Karst/MapServer/0/query` · passed 3/3 live tests, ~1675 ms

This digital, geographically referenced data set was developed by the Iowa Department of Natural Resources to carry out agency responsibilities related to management, protection, and development of Iowa's natural resources.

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
  "action": "government.usgis_programs_iowad_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Recreation Lands (Iowa DNR)

`government.usgis_programs_iowad_top2.get` · `GET /services/Recreation/Recreation/MapServer/1/query` · passed 3/3 live tests, ~361 ms

Recreation Lands, published by Iowa DNR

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
  "action": "government.usgis_programs_iowad_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Trout Streams (Iowa DNR)

`government.usgis_programs_iowad_top3.get` · `GET /services/Recreation/Fishing/MapServer/0/query` · passed 3/3 live tests, ~1224 ms

Trout Streams, published by Iowa DNR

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
  "action": "government.usgis_programs_iowad_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://programs.iowadnr.gov.

