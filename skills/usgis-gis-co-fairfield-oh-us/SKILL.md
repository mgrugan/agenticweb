# gis.co.fairfield.oh.us

Public records and map data published by gis.co.fairfield.oh.us in the United States: Parcel Boundaries, Roads, CALU.

- **Category:** government
- **Website:** https://gis.co.fairfield.oh.us/arcgis/rest/services
- **API:** https://gis.co.fairfield.oh.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.co.fairfield.oh.us

`government.usgis_gis_fairfield_services.list` · `GET /services` · passed 3/3 live tests, ~95 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_fairfield_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcel Boundaries (gis.co.fairfield.oh.us)

`government.usgis_gis_fairfield_top1.get` · `GET /services/OpenData/ParcelBoundaries/MapServer/0/query` · passed 3/3 live tests, ~52 ms

Parcel Boundaries - Fairfield County, Ohio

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
  "action": "government.usgis_gis_fairfield_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Roads (gis.co.fairfield.oh.us)

`government.usgis_gis_fairfield_top2.get` · `GET /services/OpenData/Roads/MapServer/0/query` · passed 3/3 live tests, ~55 ms

Roads - Fairfield County, Ohio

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
  "action": "government.usgis_gis_fairfield_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CALU (gis.co.fairfield.oh.us)

`government.usgis_gis_fairfield_top3.get` · `GET /services/CALU/CALU/MapServer/0/query` · passed 3/3 live tests, ~55 ms

Current Agricultural Land Use of Fairfield County Ohio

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
  "action": "government.usgis_gis_fairfield_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.co.fairfield.oh.us.

