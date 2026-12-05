# Andover IT/GIS

Public records and map data published by Andover IT/GIS in the United States: AndoverGPV EB, Open Space, MassDOT RoadInventory.

- **Category:** government
- **Website:** https://services2.arcgis.com/lwCBy4rf304Mr16J/arcgis/rest/services
- **API:** https://services2.arcgis.com/lwCBy4rf304Mr16J/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Andover IT/GIS

`government.usgis_andover_it_gis_services.list` · `GET /services` · passed 3/3 live tests, ~637 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_andover_it_gis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AndoverGPV EB (Andover IT/GIS)

`government.usgis_andover_it_gis_top1.get` · `GET /services/AndoverGPV_EB/FeatureServer/0/query` · passed 3/3 live tests, ~160 ms

Andover GIS Viewer 20230925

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
  "action": "government.usgis_andover_it_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Open Space (Andover IT/GIS)

`government.usgis_andover_it_gis_top2.get` · `GET /services/OpenSpace/FeatureServer/0/query` · passed 3/3 live tests, ~137 ms

Andover Massachusetts Open Space. Last Updated 2021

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
  "action": "government.usgis_andover_it_gis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MassDOT RoadInventory (Andover IT/GIS)

`government.usgis_andover_it_gis_top3.get` · `GET /services/MassDOT_RoadInventory/FeatureServer/0/query` · passed 3/3 live tests, ~744 ms

Andover Massachusetts DOT Road Inventory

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
  "action": "government.usgis_andover_it_gis_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Andover IT/GIS

`government.usgis_andover_it_gis_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"AndoverGPV_EB"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_andover_it_gis_rows.get",
  "inputs": {
    "service": "AndoverGPV_EB",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

