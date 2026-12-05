# RVSS GIS

Public records and map data published by RVSS GIS in the United States: Rogue Valley Sewer System Infrastructure, RVSS Stormwater Layers, MedfordService.

- **Category:** government
- **Website:** https://services5.arcgis.com/f9aJvXZvmLstTQ3E/arcgis/rest/services
- **API:** https://services5.arcgis.com/f9aJvXZvmLstTQ3E/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by RVSS GIS

`government.usgis_rvss_gis_f9ajv_services.list` · `GET /services` · passed 3/3 live tests, ~315 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_rvss_gis_f9ajv_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Rogue Valley Sewer System Infrastructure (RVSS GIS)

`government.usgis_rvss_gis_f9ajv_top1.get` · `GET /services/RVSS_US_sewerlinemap/FeatureServer/0/query` · passed 3/3 live tests, ~760 ms

Comprehensive spatial data for Rogue Valley's sanitary sewer system including pump stations, manholes, pressurized and gravity mains, supporting infrastructure management and planning.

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
  "action": "government.usgis_rvss_gis_f9ajv_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### RVSS Stormwater Layers (RVSS GIS)

`government.usgis_rvss_gis_f9ajv_top2.get` · `GET /services/RVSS_Stormwater_Layers/FeatureServer/0/query` · passed 3/3 live tests, ~199 ms

Static hosted layer for use on public facing RVSS websites and maps. Published 05/26/2021. Updated Oct. 2025 to include A.Galluzzo modified data.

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
  "action": "government.usgis_rvss_gis_f9ajv_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MedfordService (RVSS GIS)

`government.usgis_rvss_gis_f9ajv_top3.get` · `GET /services/MedfordService/FeatureServer/0/query` · passed 3/3 live tests, ~715 ms

City of Medford Sewer Service Area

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
  "action": "government.usgis_rvss_gis_f9ajv_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by RVSS GIS

`government.usgis_rvss_gis_f9ajv_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~145 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"RVSS_US_sewerlinemap"` |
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
  "action": "government.usgis_rvss_gis_f9ajv_rows.get",
  "inputs": {
    "service": "RVSS_US_sewerlinemap",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

