# gis@baltimorecountymd.gov

Public records and map data published by gis@baltimorecountymd.gov in the United States: County Boundary, Parcels, 200 Scale Grid.

- **Category:** government
- **Website:** https://bcgisdata.baltimorecountymd.gov/arcgis/rest/services
- **API:** https://bcgisdata.baltimorecountymd.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis@baltimorecountymd.gov

`government.usgis_bcgisdata_balt_services.list` · `GET /services` · passed 3/3 live tests, ~458 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bcgisdata_balt_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### County Boundary (gis@baltimorecountymd.gov)

`government.usgis_bcgisdata_balt_top1.get` · `GET /services/Admin/CountyBoundary/MapServer/0/query` · passed 3/3 live tests, ~120 ms

The County Boundary represents the land boundary for Baltimore County, Maryland.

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
  "action": "government.usgis_bcgisdata_balt_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels (gis@baltimorecountymd.gov)

`government.usgis_bcgisdata_balt_top2.get` · `GET /services/Property/Property/MapServer/1/query` · passed 3/3 live tests, ~577 ms

This layer shows property information for Baltimore County.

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
  "action": "government.usgis_bcgisdata_balt_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 200 Scale Grid (gis@baltimorecountymd.gov)

`government.usgis_bcgisdata_balt_top3.get` · `GET /services/Admin/Grids/MapServer/1/query` · passed 3/3 live tests, ~94 ms

200 Scale grid used for splitting imagery, LiDAR and planimetric data.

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
  "action": "government.usgis_bcgisdata_balt_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://bcgisdata.baltimorecountymd.gov.

