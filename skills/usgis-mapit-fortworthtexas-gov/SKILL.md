# City of Fort Worth Police Department

Public records and map data published by City of Fort Worth Police Department in the United States: CFW Police Crime Data Points, CFW City Limits.

- **Category:** government
- **Website:** https://mapit.fortworthtexas.gov/ags/rest/services
- **API:** https://mapit.fortworthtexas.gov/ags/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Fort Worth Police Department

`government.usgis_mapit_fortwort_services.list` · `GET /services` · passed 3/3 live tests, ~39 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mapit_fortwort_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CFW Police Crime Data Points (City of Fort Worth Police Department)

`government.usgis_mapit_fortwort_top1.get` · `GET /services/CIVIC/Crime_Data/MapServer/0/query` · passed 3/3 live tests, ~114 ms

This data comes from the police department and includes crime data sorted by offense. Data is updated weekly on Sunday.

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
  "action": "government.usgis_mapit_fortwort_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CFW City Limits (City of Fort Worth Police Department)

`government.usgis_mapit_fortwort_top2.get` · `GET /services/CIVIC/OpenData_Boundaries/MapServer/27/query` · passed 3/3 live tests, ~73 ms

Corporate boundary for the City of Fort Worth. Includes both full purpose and limited purpose areas. Data is updated regularly to reflect new annexations.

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
  "action": "government.usgis_mapit_fortwort_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://mapit.fortworthtexas.gov.

