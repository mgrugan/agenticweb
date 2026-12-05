# Nevada Department of Transportation (NDOT)

Public records and map data published by Nevada Department of Transportation (NDOT) in the United States: PLSS, TRINA Stations.

- **Category:** government
- **Website:** https://gis.dot.nv.gov/agsphs/rest/services
- **API:** https://gis.dot.nv.gov/agsphs/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Nevada Department of Transportation (…

`government.usgis_gis_dot_nv_services.list` · `GET /services` · passed 3/3 live tests, ~84 ms

List the map data services published by Nevada Department of Transportation (NDOT)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_dot_nv_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PLSS (Nevada Department of Transportation (NDOT))

`government.usgis_gis_dot_nv_top1.get` · `GET /services/LOIS/PLSS/FeatureServer/0/query` · passed 3/3 live tests, ~745 ms

This data set provides land survey control information, updated periodically, for all Location projects completed by the Nevada Department of Transportation Location Division.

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
  "action": "government.usgis_gis_dot_nv_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TRINA Stations (Nevada Department of Transportation (NDOT))

`government.usgis_gis_dot_nv_top2.get` · `GET /services/Hosted/TRINA_Stations/FeatureServer/0/query` · passed 3/3 live tests, ~422 ms

TRINA Stations in the state of Nevada. Managed by Traffic Information Department.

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
  "action": "government.usgis_gis_dot_nv_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.dot.nv.gov.

