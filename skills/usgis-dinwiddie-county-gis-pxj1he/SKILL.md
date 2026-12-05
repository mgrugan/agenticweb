# Dinwiddie County GIS

Public records and map data published by Dinwiddie County GIS in the United States: Dinwiddie County Operational Layers READ ONLY, Comprehensive Plan READ ONLY, Flood Zone.

- **Category:** government
- **Website:** https://services.arcgis.com/pXJ1hE8HkwpsRwne/arcgis/rest/services
- **API:** https://services.arcgis.com/pXJ1hE8HkwpsRwne/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Dinwiddie County GIS

`government.usgis_dinwiddie_coun_services.list` · `GET /services` · passed 3/3 live tests, ~156 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dinwiddie_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Dinwiddie County Operational Layers READ ONLY (Dinwiddie County GIS)

`government.usgis_dinwiddie_coun_top1.get` · `GET /services/Dinwiddie_Operational_Layers_view/FeatureServer/0/query` · passed 3/3 live tests, ~138 ms

Dinwiddie County Operational Layers READ ONLY Web Service supports the Dinwiddie County Parcel Viewer.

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
  "action": "government.usgis_dinwiddie_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Comprehensive Plan READ ONLY (Dinwiddie County GIS)

`government.usgis_dinwiddie_coun_top2.get` · `GET /services/Comprehensive_Plan_view/FeatureServer/196/query` · passed 3/3 live tests, ~177 ms

Dinwiddie County Comprehensive Plan approved by the Board of Supervisors in November 2023.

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
  "action": "government.usgis_dinwiddie_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Flood Zone (Dinwiddie County GIS)

`government.usgis_dinwiddie_coun_top3.get` · `GET /services/Flood_Zone/FeatureServer/83/query` · passed 3/3 live tests, ~143 ms

Locally stored Flood Zone data based off ESRI's USA Flood Hazard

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
  "action": "government.usgis_dinwiddie_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Dinwiddie County GIS

`government.usgis_dinwiddie_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~112 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Dinwiddie_Operational_Layers_view"` |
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
  "action": "government.usgis_dinwiddie_coun_rows.get",
  "inputs": {
    "service": "Dinwiddie_Operational_Layers_view",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

