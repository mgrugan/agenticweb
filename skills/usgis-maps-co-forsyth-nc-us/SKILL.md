# maps.co.forsyth.nc.us

Public records and map data published by maps.co.forsyth.nc.us in the United States: Topography - 10 foot, Parcels, Soils.

- **Category:** government
- **Website:** https://maps.co.forsyth.nc.us/arcgis/rest/services
- **API:** https://maps.co.forsyth.nc.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.co.forsyth.nc.us

`government.usgis_maps_forsyth_n_services.list` · `GET /services` · passed 3/3 live tests, ~72 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_forsyth_n_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Topography - 10 foot (maps.co.forsyth.nc.us)

`government.usgis_maps_forsyth_n_top1.get` · `GET /services/Environmental/Environmental_Planning_Inspection/MapServer/0/query` · passed 3/3 live tests, ~104 ms

Topography - 10 foot, published by maps.co.forsyth.nc.us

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
  "action": "government.usgis_maps_forsyth_n_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels (maps.co.forsyth.nc.us)

`government.usgis_maps_forsyth_n_top2.get` · `GET /services/Tax/TPV_Main/MapServer/11/query` · passed 3/3 live tests, ~99 ms

Parcels, published by maps.co.forsyth.nc.us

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
  "action": "government.usgis_maps_forsyth_n_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Soils (maps.co.forsyth.nc.us)

`government.usgis_maps_forsyth_n_top3.get` · `GET /services/Environmental/Soils/MapServer/1/query` · passed 3/3 live tests, ~492 ms

Soils, published by maps.co.forsyth.nc.us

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
  "action": "government.usgis_maps_forsyth_n_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.co.forsyth.nc.us.

