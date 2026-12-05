# intervector.leoncountyfl.gov

Public records and map data published by intervector.leoncountyfl.gov in the United States: Tallahassee City Limit, Parcels - NAL, Subdivision Boundaries.

- **Category:** government
- **Website:** https://intervector.leoncountyfl.gov/intervector/rest/services
- **API:** https://intervector.leoncountyfl.gov/intervector/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by intervector.leoncountyfl.gov

`government.usgis_intervector_le_services.list` · `GET /services` · passed 3/3 live tests, ~82 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_intervector_le_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tallahassee City Limit (intervector.leoncountyfl.gov)

`government.usgis_intervector_le_top1.get` · `GET /services/MapServices/TLC_Overlay_Citylimits_WM_D/MapServer/0/query` · passed 3/3 live tests, ~99 ms

Polygon layer delineating the official city boundary of Tallahassee, Florida, maintained with updates following municipal annexations.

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
  "action": "government.usgis_intervector_le_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels - NAL (intervector.leoncountyfl.gov)

`government.usgis_intervector_le_top2.get` · `GET /services/MapServices/TLC_OverlayParnal_D_WM/MapServer/0/query` · passed 3/3 live tests, ~2542 ms

This feature layer displays tax parcel boundaries for Tallahassee and Leon County, Florida as provided by the Leon County Property Appraisers Office. This is an enhanced parcel layer with owner information, legal descriptions, and tax value information.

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
  "action": "government.usgis_intervector_le_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Subdivision Boundaries (intervector.leoncountyfl.gov)

`government.usgis_intervector_le_top3.get` · `GET /services/MapServices/TLC_OverlaySubdivision_D_WM/MapServer/0/query` · passed 3/3 live tests, ~196 ms

This feature layer displays detailed subdivision boundary polygons covering Leon County and Tallahassee, Florida, sourced from the County Property Appraiser's Office for property assessment and planning.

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
  "action": "government.usgis_intervector_le_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://intervector.leoncountyfl.gov.

