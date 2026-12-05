# logis.loudoun.gov

Public records and map data published by logis.loudoun.gov in the United States: Loudoun Parcels, Loudoun Town Boundaries, Loudoun Zoning.

- **Category:** government
- **Website:** https://logis.loudoun.gov/gis/rest/services
- **API:** https://logis.loudoun.gov/gis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by logis.loudoun.gov

`government.usgis_logis_loudoun_services.list` · `GET /services` · passed 3/3 live tests, ~55 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_logis_loudoun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Loudoun Parcels (logis.loudoun.gov)

`government.usgis_logis_loudoun_top1.get` · `GET /services/COL/LandRecords/MapServer/0/query` · passed 3/3 live tests, ~57 ms

A parcel is a tract or plot of land surveyed and defined by legal ownership. Data were compiled from plats and deeds recorded at the Clerk of the Court and from historic tax maps.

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
  "action": "government.usgis_logis_loudoun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Loudoun Town Boundaries (logis.loudoun.gov)

`government.usgis_logis_loudoun_top2.get` · `GET /services/COL/CountyBoundary/MapServer/0/query` · passed 3/3 live tests, ~59 ms

The Commonwealth of Virginia grants certain powers to incorporated municipalities. There are seven towns in the County. Washington Dulles International Airport is also included due to its jurisdictional authority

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
  "action": "government.usgis_logis_loudoun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Loudoun Zoning (logis.loudoun.gov)

`government.usgis_logis_loudoun_top3.get` · `GET /services/COL/Zoning/MapServer/0/query` · passed 3/3 live tests, ~59 ms

The zoning layer constitutes the official zoning map for Loudoun County and is a component of the official zoning ordinance.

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
  "action": "government.usgis_logis_loudoun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://logis.loudoun.gov.

