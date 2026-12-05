# gis.penndot.pa.gov

Public records and map data published by gis.penndot.pa.gov in the United States: Pennsylvania County Boundaries, RMSSEG (State Roads), Pennsylvania Municipality Boundary.

- **Category:** government
- **Website:** https://gis.penndot.pa.gov/gis/rest/services
- **API:** https://gis.penndot.pa.gov/gis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.penndot.pa.gov

`government.usgis_gis_penndot_pa_services.list` · `GET /services` · passed 3/3 live tests, ~76 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_penndot_pa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Pennsylvania County Boundaries (gis.penndot.pa.gov)

`government.usgis_gis_penndot_pa_top1.get` · `GET /services/opendata/countyboundary/MapServer/0/query` · passed 3/3 live tests, ~61 ms

Pennsylvania County Boundary Layer for use in PennDOT's Open Data Portal.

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
  "action": "government.usgis_gis_penndot_pa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### RMSSEG (State Roads) (gis.penndot.pa.gov)

`government.usgis_gis_penndot_pa_top2.get` · `GET /services/opendata/roadwaysegments/MapServer/0/query` · passed 3/3 live tests, ~288 ms

RMSSEG (Pennsylvania State Roads)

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
  "action": "government.usgis_gis_penndot_pa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Pennsylvania Municipality Boundary (gis.penndot.pa.gov)

`government.usgis_gis_penndot_pa_top3.get` · `GET /services/opendata/municipalboundaries/MapServer/0/query` · passed 3/3 live tests, ~69 ms

Municipality boundaries for the Commonwealth of Pennsylvania.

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
  "action": "government.usgis_gis_penndot_pa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.penndot.pa.gov.

