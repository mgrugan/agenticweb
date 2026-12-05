# carto.nationalmap.gov

Public records and map data published by carto.nationalmap.gov in the United States: U.S. County or Equivalent, The National Map Fire Stations & EMS Locations (USGS 2022), U.S. Quadrangle Grid 1 X 1 Degree Scale (USGS 2022).

- **Category:** government
- **Website:** https://carto.nationalmap.gov/arcgis/rest/services
- **API:** https://carto.nationalmap.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by carto.nationalmap.gov

`government.usgis_carto_national_services.list` · `GET /services` · passed 3/3 live tests, ~54 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_carto_national_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### U.S. County or Equivalent (carto.nationalmap.gov)

`government.usgis_carto_national_top1.get` · `GET /services/selectable_polygons/MapServer/1/query` · passed 3/3 live tests, ~236 ms

The USGS Governmental Unit Boundaries service from The National Map (TNM) include U.S. County or equivalent.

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
  "action": "government.usgis_carto_national_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### The National Map Fire Stations & EMS Locations (USGS 2022) (carto.nationalmap…

`government.usgis_carto_national_top2.get` · `GET /services/structures/MapServer/2/query` · passed 3/3 live tests, ~97 ms

This EPA content item depicts Fire Stations and EMS Locations in the United States and its territories (points) as developed by the USGS's The National Map.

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
  "action": "government.usgis_carto_national_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### U.S. Quadrangle Grid 1 X 1 Degree Scale (USGS 2022) (carto.nationalmap.gov)

`government.usgis_carto_national_top3.get` · `GET /services/map_indices/MapServer/1/query` · passed 3/3 live tests, ~110 ms

This EPA content item depicts USGS 1 x 1-degree index grid of quadrangles in the United States and its territories.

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
  "action": "government.usgis_carto_national_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://carto.nationalmap.gov.

