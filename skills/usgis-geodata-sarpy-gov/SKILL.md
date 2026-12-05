# Sarpy County GIS

Public records and map data published by Sarpy County GIS in the United States: Drainage Basins - Subbasins, Ag Use Parcels with Soils (Sarpy County, NE), Growth Management Zone.

- **Category:** government
- **Website:** https://geodata.sarpy.gov/arcgis/rest/services
- **API:** https://geodata.sarpy.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Sarpy County GIS

`government.usgis_geodata_sarpy_services.list` · `GET /services` · passed 3/3 live tests, ~57 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_geodata_sarpy_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Drainage Basins - Subbasins (Sarpy County GIS)

`government.usgis_geodata_sarpy_top1.get` · `GET /services/Planning/WastewaterAgency/MapServer/0/query` · passed 3/3 live tests, ~61 ms

Platte River drainage sub-basins within Sarpy County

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
  "action": "government.usgis_geodata_sarpy_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ag Use Parcels with Soils (Sarpy County, NE) (Sarpy County GIS)

`government.usgis_geodata_sarpy_top2.get` · `GET /services/Cadastral/LandRecordsDynamic/MapServer/1/query` · passed 3/3 live tests, ~80 ms

Agricultural use parcels split by soil types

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
  "action": "government.usgis_geodata_sarpy_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Growth Management Zone (Sarpy County GIS)

`government.usgis_geodata_sarpy_top3.get` · `GET /services/Planning/ZoningDynamic/MapServer/0/query` · passed 3/3 live tests, ~783 ms

Growth Management Zone from the Sarpy County Comprehensive Plan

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
  "action": "government.usgis_geodata_sarpy_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://geodata.sarpy.gov.

