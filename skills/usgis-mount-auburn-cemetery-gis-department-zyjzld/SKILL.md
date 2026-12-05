# Mount Auburn Cemetery GIS Department

Public records and map data published by Mount Auburn Cemetery GIS Department in the United States: Solstice 2023 Walking Path, Solstice 2023 Parking, CambridgeOpenSpace.

- **Category:** government
- **Website:** https://services9.arcgis.com/zYjZLdIJCvvIF7ph/arcgis/rest/services
- **API:** https://services9.arcgis.com/zYjZLdIJCvvIF7ph/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Mount Auburn Cemetery GIS Department

`government.usgis_mount_auburn_c_services.list` · `GET /services` · passed 3/3 live tests, ~217 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mount_auburn_c_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Solstice 2023 Walking Path (Mount Auburn Cemetery GIS Department)

`government.usgis_mount_auburn_c_top1.get` · `GET /services/Solstice_2023_Walking_Path/FeatureServer/11/query` · passed 3/3 live tests, ~81 ms

This layer shows the location of the path visitors with use in Solstice 2023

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
  "action": "government.usgis_mount_auburn_c_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Solstice 2023 Parking (Mount Auburn Cemetery GIS Department)

`government.usgis_mount_auburn_c_top2.get` · `GET /services/Solstice_2023_Parking/FeatureServer/6/query` · passed 3/3 live tests, ~88 ms

The Purpose of this feature class is to show the different parking areas for the SOLSTICE 2023 EVENT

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
  "action": "government.usgis_mount_auburn_c_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CambridgeOpenSpace (Mount Auburn Cemetery GIS Department)

`government.usgis_mount_auburn_c_top3.get` · `GET /services/CambridgeOpenSpace/FeatureServer/2/query` · passed 3/3 live tests, ~82 ms

Open/Green Spaces for Cambridge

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
  "action": "government.usgis_mount_auburn_c_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Mount Auburn Cemetery GIS Department

`government.usgis_mount_auburn_c_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Solstice_2023_Walking_Path"` |
| `layer` | yes | integer | `11` |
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
  "action": "government.usgis_mount_auburn_c_rows.get",
  "inputs": {
    "service": "Solstice_2023_Walking_Path",
    "layer": 11,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

