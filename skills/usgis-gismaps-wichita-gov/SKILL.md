# City of Wichita GIS

Public records and map data published by City of Wichita GIS in the United States: Wichita Crime Incidents 90 Days, Wichita Zoning, 1 Foot Index Elevation Contours 2018.

- **Category:** government
- **Website:** https://gismaps.wichita.gov/ageweb/rest/services
- **API:** https://gismaps.wichita.gov/ageweb/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Wichita GIS

`government.usgis_gismaps_wichit_services.list` · `GET /services` · passed 3/3 live tests, ~66 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gismaps_wichit_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Wichita Crime Incidents 90 Days (City of Wichita GIS)

`government.usgis_gismaps_wichit_top1.get` · `GET /services/OpenData/Crime/MapServer/0/query` · passed 3/3 live tests, ~90 ms

Generalized crime data for the previous 90 days in the City of Wichita.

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
  "action": "government.usgis_gismaps_wichit_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Wichita Zoning (City of Wichita GIS)

`government.usgis_gismaps_wichit_top2.get` · `GET /services/COWGIS/Plan_Zoning/MapServer/0/query` · passed 3/3 live tests, ~94 ms

This polygon layer is coded to display the zoning code of areas throughout the City of Wichita.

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
  "action": "government.usgis_gismaps_wichit_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 1 Foot Index Elevation Contours 2018 (City of Wichita GIS)

`government.usgis_gismaps_wichit_top3.get` · `GET /services/MISC/Elevation/MapServer/0/query` · passed 3/3 live tests, ~1585 ms

This layer contains 1 foot index elevation contours for 2018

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
  "action": "government.usgis_gismaps_wichit_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gismaps.wichita.gov.

