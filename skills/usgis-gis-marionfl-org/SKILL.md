# FGDL - Florida Geographic Data Library

Public records and map data published by FGDL - Florida Geographic Data Library in the United States: Zoning Adjustment Areas, Educational Benefit Districts.

- **Category:** government
- **Website:** https://gis.marionfl.org/public/rest/services
- **API:** https://gis.marionfl.org/public/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by FGDL - Florida Geographic Data Library

`government.usgis_gis_marionfl_services.list` · `GET /services` · passed 3/3 live tests, ~79 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_marionfl_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Zoning Adjustment Areas (FGDL - Florida Geographic Data Library)

`government.usgis_gis_marionfl_top1.get` · `GET /services/General/PlanningZoning/MapServer/0/query` · passed 3/3 live tests, ~138 ms

Zoning Adjustment Areas, published by FGDL - Florida Geographic Data Library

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
  "action": "government.usgis_gis_marionfl_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Educational Benefit Districts (FGDL - Florida Geographic Data Library)

`government.usgis_gis_marionfl_top2.get` · `GET /services/General/Education/MapServer/0/query` · passed 3/3 live tests, ~172 ms

Educational Benefit Districts, published by FGDL - Florida Geographic Data Library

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
  "action": "government.usgis_gis_marionfl_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.marionfl.org.

