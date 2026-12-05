# Pickaway County GIS Dept

Public records and map data published by Pickaway County GIS Dept in the United States: Base Map, Flood Map Layers, Parcels Search.

- **Category:** government
- **Website:** https://services6.arcgis.com/FhJ42byMw3LmPYCN/arcgis/rest/services
- **API:** https://services6.arcgis.com/FhJ42byMw3LmPYCN/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Pickaway County GIS Dept

`government.usgis_pickaway_count_services.list` · `GET /services` · passed 3/3 live tests, ~209 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_pickaway_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Base Map (Pickaway County GIS Dept)

`government.usgis_pickaway_count_top1.get` · `GET /services/Base_Map/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

Base Map for Pickaway County, basic boundary data for the county that includes, main streams, roads, RR, jurd boundaries, etc. 11-25-2026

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
  "action": "government.usgis_pickaway_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Flood Map Layers (Pickaway County GIS Dept)

`government.usgis_pickaway_count_top2.get` · `GET /services/Flood_Map_Layers/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

FEMA DFIRM Flood Map For Pickaway County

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
  "action": "government.usgis_pickaway_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels Search (Pickaway County GIS Dept)

`government.usgis_pickaway_count_top3.get` · `GET /services/Parcels_Search/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

Parcels Serach Linked to Auditor CAMA Data - Addresses: 11-25-2026 - Addresses Updated - Parcels have been updated 11-17-2026.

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
  "action": "government.usgis_pickaway_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Pickaway County GIS Dept

`government.usgis_pickaway_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Base_Map"` |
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
  "action": "government.usgis_pickaway_count_rows.get",
  "inputs": {
    "service": "Base_Map",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

