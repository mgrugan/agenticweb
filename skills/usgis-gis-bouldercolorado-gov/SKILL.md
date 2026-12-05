# City of Boulder

Public records and map data published by City of Boulder in the United States: OSMP Current Trailhead Closures, OSMP Trail Difficulty Ratings, OSMP Properties.

- **Category:** government
- **Website:** https://gis.bouldercolorado.gov/ags_svr2/rest/services
- **API:** https://gis.bouldercolorado.gov/ags_svr2/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Boulder

`government.usgis_gis_bouldercol_services.list` · `GET /services` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_bouldercol_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### OSMP Current Trailhead Closures (City of Boulder)

`government.usgis_gis_bouldercol_top1.get` · `GET /services/osmp/TrailheadClosures/MapServer/0/query` · passed 3/3 live tests, ~81 ms

Currently closed trailheads on Open Space and Mountain Parks lands.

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
  "action": "government.usgis_gis_bouldercol_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OSMP Trail Difficulty Ratings (City of Boulder)

`government.usgis_gis_bouldercol_top2.get` · `GET /services/osmp/TrailsNEW/MapServer/0/query` · passed 3/3 live tests, ~183 ms

This trail difficulty layer allows visitors to view information about trail difficulty by each trail segment.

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
  "action": "government.usgis_gis_bouldercol_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OSMP Properties (City of Boulder)

`government.usgis_gis_bouldercol_top3.get` · `GET /services/osmp/PropertiesView/MapServer/0/query` · passed 3/3 live tests, ~129 ms

This data represents properties that City of Boulder Open Space & Mountain Parks owns, manages, or holds a Conservation Easement on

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
  "action": "government.usgis_gis_bouldercol_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.bouldercolorado.gov.

