# Bexar County

Public records and map data published by Bexar County in the United States: Bexar County Private Schools, Bexar County School Districts, Bexar County Boundary.

- **Category:** government
- **Website:** https://maps.bexar.org/arcgis/rest/services
- **API:** https://maps.bexar.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Bexar County

`government.usgis_maps_bexar_services.list` · `GET /services` · passed 3/3 live tests, ~65 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_bexar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Bexar County Private Schools (Bexar County)

`government.usgis_maps_bexar_top1.get` · `GET /services/Schools/MapServer/0/query` · passed 3/3 live tests, ~70 ms

Private Schools in Bexar County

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
  "action": "government.usgis_maps_bexar_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Bexar County School Districts (Bexar County)

`government.usgis_maps_bexar_top2.get` · `GET /services/SchoolDistricts/MapServer/0/query` · passed 3/3 live tests, ~64 ms

School Districts within Bexar County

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
  "action": "government.usgis_maps_bexar_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Bexar County Boundary (Bexar County)

`government.usgis_maps_bexar_top3.get` · `GET /services/CountyBoundary/MapServer/0/query` · passed 3/3 live tests, ~63 ms

Boundary of Bexar County, Texas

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
  "action": "government.usgis_maps_bexar_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.bexar.org.

