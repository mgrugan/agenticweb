# cotinter.leoncountyfl.gov

Public records and map data published by cotinter.leoncountyfl.gov in the United States: City of Tallahassee Property Portfolio, Traffic Camera Locations, Crime Watch Areas.

- **Category:** government
- **Website:** https://cotinter.leoncountyfl.gov/cotinter/rest/services
- **API:** https://cotinter.leoncountyfl.gov/cotinter/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by cotinter.leoncountyfl.gov

`government.usgis_cotinter_leonc_services.list` · `GET /services` · passed 3/3 live tests, ~63 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_cotinter_leonc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City of Tallahassee Property Portfolio (cotinter.leoncountyfl.gov)

`government.usgis_cotinter_leonc_top1.get` · `GET /services/Vector/COT_RealEstateInventory_D_WM/MapServer/0/query` · passed 3/3 live tests, ~1380 ms

This service provides detailed spatial data on tax parcels owned by the City of Tallahassee, Florida, supporting municipal property and infrastructure management.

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
  "action": "government.usgis_cotinter_leonc_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Traffic Camera Locations (cotinter.leoncountyfl.gov)

`government.usgis_cotinter_leonc_top2.get` · `GET /services/Vector/COT_DriverInfoCenter_D_WM/MapServer/0/query` · passed 3/3 live tests, ~83 ms

This feature layer displays locations of traffic cameras in Tallahassee and Leon County, Florida The cameras are maintained by Tallahassee Advanced Traffic Management System (TATMS).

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
  "action": "government.usgis_cotinter_leonc_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Crime Watch Areas (cotinter.leoncountyfl.gov)

`government.usgis_cotinter_leonc_top3.get` · `GET /services/Vector/COT_InterTOPS_D_WM/MapServer/0/query` · passed 3/3 live tests, ~106 ms

Crime Watch Areas, published by cotinter.leoncountyfl.gov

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
  "action": "government.usgis_cotinter_leonc_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://cotinter.leoncountyfl.gov.

