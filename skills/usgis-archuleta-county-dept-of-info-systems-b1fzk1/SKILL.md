# Archuleta County Dept of Info Systems

Public records and map data published by Archuleta County Dept of Info Systems in the United States: Parcels, ElectionGeography public, Archuleta County Road Centerlines and Site Addresses.

- **Category:** government
- **Website:** https://services5.arcgis.com/b1fZk1fY2MHCTEXz/arcgis/rest/services
- **API:** https://services5.arcgis.com/b1fZk1fY2MHCTEXz/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Archuleta County Dept of Info Systems

`government.usgis_archuleta_coun_services.list` · `GET /services` · passed 3/3 live tests, ~243 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_archuleta_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels (Archuleta County Dept of Info Systems)

`government.usgis_archuleta_coun_top1.get` · `GET /services/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

Archuleta County Parcels Data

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
  "action": "government.usgis_archuleta_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ElectionGeography public (Archuleta County Dept of Info Systems)

`government.usgis_archuleta_coun_top2.get` · `GET /services/ElectionGeography_public/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

A public feature layer view used by election staff to share information about election geography with the public.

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
  "action": "government.usgis_archuleta_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Archuleta County Road Centerlines and Site Addresses (Archuleta County Dept o…

`government.usgis_archuleta_coun_top3.get` · `GET /services/Road_Centerlines_by_Maintenance/FeatureServer/1/query` · passed 3/3 live tests, ~101 ms

Comprehensive geospatial data for Archuleta County roads and site addresses, categorized by maintenance responsibility and supporting detailed address management.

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
  "action": "government.usgis_archuleta_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Archuleta County Dept of Info Systems

`government.usgis_archuleta_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels"` |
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
  "action": "government.usgis_archuleta_coun_rows.get",
  "inputs": {
    "service": "Parcels",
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

