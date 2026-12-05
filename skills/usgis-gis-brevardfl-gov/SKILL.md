# Brevard County GIS

Public records and map data published by Brevard County GIS in the United States: Brevard County Zoning, Brevard County Future Land Use, City Boundaries.

- **Category:** government
- **Website:** https://gis.brevardfl.gov/gissrv/rest/services
- **API:** https://gis.brevardfl.gov/gissrv/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Brevard County GIS

`government.usgis_gis_brevardfl_services.list` · `GET /services` · passed 3/3 live tests, ~56 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_brevardfl_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Brevard County Zoning (Brevard County GIS)

`government.usgis_gis_brevardfl_top1.get` · `GET /services/Planning_Development/Zoning_WKID2881/MapServer/0/query` · passed 3/3 live tests, ~53 ms

Polygon zoning boundaries for Brevard County, Florida.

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
  "action": "government.usgis_gis_brevardfl_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Brevard County Future Land Use (Brevard County GIS)

`government.usgis_gis_brevardfl_top2.get` · `GET /services/Planning_Development/FLU_WKID2881/MapServer/0/query` · passed 3/3 live tests, ~52 ms

Future land use designations and related amendment and appeal information for Brevard County, Florida.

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
  "action": "government.usgis_gis_brevardfl_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Boundaries (Brevard County GIS)

`government.usgis_gis_brevardfl_top3.get` · `GET /services/Emergency_Management/9_1_1_Emergency_Response_Layers/MapServer/0/query` · passed 3/3 live tests, ~55 ms

City boundary polygons for Brevard County, Florida, published by Brevard County GIS.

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
  "action": "government.usgis_gis_brevardfl_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.brevardfl.gov.

