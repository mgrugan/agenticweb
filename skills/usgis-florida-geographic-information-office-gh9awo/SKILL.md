# Florida Geographic Information Office

Public records and map data published by Florida Geographic Information Office in the United States: Hurricane Michael Supplemental LiDAR Footprint, FGIO LiDAR Counties View, FL Peninsular LiDAR Acquisition Footprint.

- **Category:** government
- **Website:** https://services9.arcgis.com/Gh9awoU677aKree0/arcgis/rest/services
- **API:** https://services9.arcgis.com/Gh9awoU677aKree0/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Florida Geographic Information Office

`government.usgis_florida_geogra_services.list` · `GET /services` · passed 3/3 live tests, ~202 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_florida_geogra_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Hurricane Michael Supplemental LiDAR Footprint (Florida Geographic Informatio…

`government.usgis_florida_geogra_top1.get` · `GET /services/Hurricane_Michael_Supplemental_LiDAR/FeatureServer/0/query` · passed 3/3 live tests, ~357 ms

Denotes the footprint of the Hurricane Michael Supplemental LiDAR acquisition project.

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
  "action": "government.usgis_florida_geogra_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FGIO LiDAR Counties View (Florida Geographic Information Office)

`government.usgis_florida_geogra_top2.get` · `GET /services/FGIO_LiDAR_Counties_View/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

A view-only layer for county statuses regarding collection of LiDAR data for the FL Peninsular LiDAR acquisition project.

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
  "action": "government.usgis_florida_geogra_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FL Peninsular LiDAR Acquisition Footprint (Florida Geographic Information Off…

`government.usgis_florida_geogra_top3.get` · `GET /services/FL_Pennisular_Acquisition_Footprint/FeatureServer/0/query` · passed 3/3 live tests, ~399 ms

Denotes the footprint of the FL Peninsular LiDAR acquisition project.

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
  "action": "government.usgis_florida_geogra_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Florida Geographic Information Office

`government.usgis_florida_geogra_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Hurricane_Michael_Supplemental_LiDAR"` |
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
  "action": "government.usgis_florida_geogra_rows.get",
  "inputs": {
    "service": "Hurricane_Michael_Supplemental_LiDAR",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

