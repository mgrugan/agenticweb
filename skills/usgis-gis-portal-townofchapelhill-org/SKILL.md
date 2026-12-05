# Town of Chapel Hill

Public records and map data published by Town of Chapel Hill in the United States: Corporate Limits, Jurisdictional Limits, Streets.

- **Category:** government
- **Website:** https://gis-portal.townofchapelhill.org/server/rest/services
- **API:** https://gis-portal.townofchapelhill.org/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Chapel Hill

`government.usgis_gis_portal_tow_services.list` · `GET /services` · passed 3/3 live tests, ~98 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_portal_tow_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Corporate Limits (Town of Chapel Hill)

`government.usgis_gis_portal_tow_top1.get` · `GET /services/OpenData/Corporate_Limits/MapServer/0/query` · passed 3/3 live tests, ~106 ms

Corporate Limits for Chapel Hill, North Carolina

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
  "action": "government.usgis_gis_portal_tow_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Jurisdictional Limits (Town of Chapel Hill)

`government.usgis_gis_portal_tow_top2.get` · `GET /services/OpenData/JurisdictionalLimits/MapServer/0/query` · passed 3/3 live tests, ~109 ms

Jurisdictional limits for Chapel Hill, North Carolina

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
  "action": "government.usgis_gis_portal_tow_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Streets (Town of Chapel Hill)

`government.usgis_gis_portal_tow_top3.get` · `GET /services/OpenData/Streets/MapServer/0/query` · passed 3/3 live tests, ~115 ms

Line features representing the centerline of street corridors in Orange County, NC including Chapel Hill, NC. Data maintained by Orange County, the Town of Chapel Hill, and the Town of Carrboro. Updated regularly as needed.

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
  "action": "government.usgis_gis_portal_tow_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis-portal.townofchapelhill.org.

