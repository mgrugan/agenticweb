# FEMA

Public records and map data published by FEMA in the United States: Commission Districts, City Boundary, Sheriff Beats.

- **Category:** government
- **Website:** https://gis.columbiacountyga.gov/host/rest/services
- **API:** https://gis.columbiacountyga.gov/host/rest
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by FEMA

`government.usgis_gis_columbiaco_services.list` · `GET /services` · passed 3/3 live tests, ~43 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_columbiaco_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Commission Districts (FEMA)

`government.usgis_gis_columbiaco_top1.get` · `GET /services/PublicAccess/PoliticalRepresentatives/MapServer/90/query` · passed 3/3 live tests, ~988 ms

Commission Districts, published by FEMA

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
  "action": "government.usgis_gis_columbiaco_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Boundary (FEMA)

`government.usgis_gis_columbiaco_top2.get` · `GET /services/PublicAccess/LandmarksOverlayAreas/MapServer/62/query` · passed 3/3 live tests, ~537 ms

City boundaries referenced from the Landmarks and Overlay Areas service in Portal. Landmarks and overlay areas data to support mapping and visualization in web GIS solutions. This service can be used to configure content with public access.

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
  "action": "government.usgis_gis_columbiaco_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sheriff Beats (FEMA)

`government.usgis_gis_columbiaco_top3.get` · `GET /services/PublicAccess/PublicSafety/MapServer/108/query` · passed 3/3 live tests, ~554 ms

Sherrif's Office beats referenced from the Public Safety service in Portal. Beats data to support mapping and visualization in web GIS solutions. This service can be used to configure content with public access.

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
  "action": "government.usgis_gis_columbiaco_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.columbiacountyga.gov.

