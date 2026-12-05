# NCDOT GIS Unit

Public records and map data published by NCDOT GIS Unit in the United States: NCDOT CountyBdy Poly, NC Municipal Boundaries, NC - 2024-2033 STIP Lines.

- **Category:** government
- **Website:** https://gis11.services.ncdot.gov/arcgis/rest/services
- **API:** https://gis11.services.ncdot.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NCDOT GIS Unit

`government.usgis_gis11_services_services.list` · `GET /services` · passed 3/3 live tests, ~81 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis11_services_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NCDOT CountyBdy Poly (NCDOT GIS Unit)

`government.usgis_gis11_services_top1.get` · `GET /services/NCDOT_CountyBdy_Poly/MapServer/0/query` · passed 3/3 live tests, ~80 ms

NCDOT CountyBdy Poly, published by NCDOT GIS Unit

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
  "action": "government.usgis_gis11_services_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NC Municipal Boundaries (NCDOT GIS Unit)

`government.usgis_gis11_services_top2.get` · `GET /services/NCDOT_CityBdy_Poly/MapServer/0/query` · passed 3/3 live tests, ~84 ms

NCDOT City Boundaries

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
  "action": "government.usgis_gis11_services_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NC - 2024-2033 STIP Lines (NCDOT GIS Unit)

`government.usgis_gis11_services_top3.get` · `GET /services/NCDOT_STIP/MapServer/0/query` · passed 3/3 live tests, ~84 ms

2024-2033 STIP Lines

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
  "action": "government.usgis_gis11_services_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis11.services.ncdot.gov.

