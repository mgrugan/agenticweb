# Montgomery County Planning

Public records and map data published by Montgomery County Planning in the United States: Metro Station Buffers, Trails - Trail Units, Pipeline.

- **Category:** government
- **Website:** https://montgomeryplans.org/server/rest/services
- **API:** https://montgomeryplans.org/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Montgomery County Planning

`government.usgis_montgomeryplan_services.list` · `GET /services` · passed 3/3 live tests, ~74 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_montgomeryplan_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Metro Station Buffers (Montgomery County Planning)

`government.usgis_montgomeryplan_top1.get` · `GET /services/Hosted/MetroStation_buffers_OneMile_HalfMile/FeatureServer/0/query` · passed 3/3 live tests, ~745 ms

Half Mile and One Mile buffers around Metro Stations in Montgomery County, MD.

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
  "action": "government.usgis_montgomeryplan_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Trails - Trail Units (Montgomery County Planning)

`government.usgis_montgomeryplan_top2.get` · `GET /services/Trails/TrailUnits_Ln/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

The existing units of paths and trails for local, state, and federal park systems (primarily M-NCPPC) within Montgomery County, Maryland.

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
  "action": "government.usgis_montgomeryplan_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Pipeline (Montgomery County Planning)

`government.usgis_montgomeryplan_top3.get` · `GET /services/Overlays/Pipeline/FeatureServer/1/query` · passed 3/3 live tests, ~73 ms

Development Tracking areas in Montgomery County, MD.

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
  "action": "government.usgis_montgomeryplan_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://montgomeryplans.org.

