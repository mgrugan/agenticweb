# gis.stmaryscountymd.gov

Public records and map data published by gis.stmaryscountymd.gov in the United States: County Parks, Museums, & Historic Sites, Public School Locations.

- **Category:** government
- **Website:** https://gis.stmaryscountymd.gov/server/rest/services
- **API:** https://gis.stmaryscountymd.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.stmaryscountymd.gov

`government.usgis_gis_stmaryscou_services.list` · `GET /services` · passed 3/3 live tests, ~69 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_stmaryscou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### County Parks, Museums, & Historic Sites (gis.stmaryscountymd.gov)

`government.usgis_gis_stmaryscou_top1.get` · `GET /services/Public/General1/MapServer/0/query` · passed 3/3 live tests, ~62 ms

County Parks, Museums, & Historic Sites, published by gis.stmaryscountymd.gov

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
  "action": "government.usgis_gis_stmaryscou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public School Locations (gis.stmaryscountymd.gov)

`government.usgis_gis_stmaryscou_top2.get` · `GET /services/Public/General1/FeatureServer/0/query` · passed 3/3 live tests, ~71 ms

Public School Locations, published by gis.stmaryscountymd.gov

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
  "action": "government.usgis_gis_stmaryscou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.stmaryscountymd.gov.

