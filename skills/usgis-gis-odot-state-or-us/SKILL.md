# ODOT

Public records and map data published by ODOT in the United States: City Limits - Oregon GeoHUB - ODOT, Oregon Signed Routes.

- **Category:** government
- **Website:** https://gis.odot.state.or.us/arcgis1006/rest/services
- **API:** https://gis.odot.state.or.us/arcgis1006/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ODOT

`government.usgis_gis_odot_state_services.list` · `GET /services` · passed 3/3 live tests, ~64 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_odot_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Limits - Oregon GeoHUB - ODOT (ODOT)

`government.usgis_gis_odot_state_top1.get` · `GET /services/data_layers/city_limits/MapServer/0/query` · passed 3/3 live tests, ~118 ms

This data represents the State of Oregon city limit boundaries. Each city limit is defined as a continuous area within the statutory boundary of an incorporated city, which is the smallest subdivision of an annexed area. It is represented as spatial data (polygon with label point). Each such area i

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
  "action": "government.usgis_gis_odot_state_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.odot.state.or.us.

## Not used

- `/services/transgis/catalog/MapServer/1/query`: failed live test: site returned an error

