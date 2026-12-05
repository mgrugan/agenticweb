# Cumberland County Planning

Public records and map data published by Cumberland County Planning in the United States: City Limits, Development Reviews.

- **Category:** government
- **Website:** https://gis.co.cumberland.nc.us/server/rest/services
- **API:** https://gis.co.cumberland.nc.us/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Cumberland County Planning

`government.usgis_gis_cumberland_services.list` · `GET /services` · passed 3/3 live tests, ~169 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_cumberland_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Limits (Cumberland County Planning)

`government.usgis_gis_cumberland_top1.get` · `GET /services/AdminBoundaries/CityLimits/MapServer/0/query` · passed 3/3 live tests, ~292 ms

Cumberland County municipal boundaries.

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
  "action": "government.usgis_gis_cumberland_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Development Reviews (Cumberland County Planning)

`government.usgis_gis_cumberland_top2.get` · `GET /services/GIS/DevReviews/MapServer/0/query` · passed 3/3 live tests, ~213 ms

Reviews of small and large scale development projects within Cumberland County, NC.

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
  "action": "government.usgis_gis_cumberland_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.co.cumberland.nc.us.

