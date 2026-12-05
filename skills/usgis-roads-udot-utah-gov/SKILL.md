# roads.udot.utah.gov

Public records and map data published by roads.udot.utah.gov in the United States: I-15 Centerline Layer, UDOT Routes (ALRS).

- **Category:** government
- **Website:** https://roads.udot.utah.gov/server/rest/services
- **API:** https://roads.udot.utah.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by roads.udot.utah.gov

`government.usgis_roads_udot_uta_services.list` · `GET /services` · passed 3/3 live tests, ~42 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_roads_udot_uta_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### I-15 Centerline Layer (roads.udot.utah.gov)

`government.usgis_roads_udot_uta_top1.get` · `GET /services/Public/UDOT_Routes/MapServer/0/query` · passed 3/3 live tests, ~435 ms

Interstate 15 centerline filtered from the UDOT Routes layer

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
  "action": "government.usgis_roads_udot_uta_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### UDOT Routes (ALRS) (roads.udot.utah.gov)

`government.usgis_roads_udot_uta_top2.get` · `GET /services/Public/UDOT_Routes/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

Primary Routes from UDOT Roads and Highways. Centerlines for Interstates, US Routes, State Routes, and Federal Aid Routes in Utah.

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
  "action": "government.usgis_roads_udot_uta_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://roads.udot.utah.gov.

