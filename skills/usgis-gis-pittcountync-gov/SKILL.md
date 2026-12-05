# Pitt County Planning Department

Public records and map data published by Pitt County Planning Department in the United States: Pitt County Boundary, Public Water Supply, Voluntary Agriculture Districts.

- **Category:** government
- **Website:** https://gis.pittcountync.gov/gis/rest/services
- **API:** https://gis.pittcountync.gov/gis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Pitt County Planning Department

`government.usgis_gis_pittcounty_services.list` · `GET /services` · passed 3/3 live tests, ~91 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_pittcounty_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Pitt County Boundary (Pitt County Planning Department)

`government.usgis_gis_pittcounty_top1.get` · `GET /services/PittOpenData/CadastralPitt/MapServer/0/query` · passed 3/3 live tests, ~104 ms

Pitt County North Carolina - County Boundary This feature contains one polygon representing the county boundary. -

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
  "action": "government.usgis_gis_pittcounty_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Voluntary Agriculture Districts (Pitt County Planning Department)

`government.usgis_gis_pittcounty_top3.get` · `GET /services/PittOpenData/PlanningPitt/MapServer/0/query` · passed 3/3 live tests, ~119 ms

Voluntary Agriculture Districts in Pitt County, North Carolina. -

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
  "action": "government.usgis_gis_pittcounty_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.pittcountync.gov.

## Not used

- `/services/PittOpenData/HydrologyPitt/MapServer/0/query`: failed live test: site returned an error

