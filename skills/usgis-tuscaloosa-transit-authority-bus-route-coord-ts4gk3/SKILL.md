# Tuscaloosa Transit Authority Bus Route Coordinates

Public records and map data published by Tuscaloosa Transit Authority Bus Route Coordinates in the United States: Alabama Public Transit WFL1, Major Flowlines, NBS Sites w labels.

- **Category:** government
- **Website:** https://services.arcgis.com/ts4gk3YgS68yLGFl/arcgis/rest/services
- **API:** https://services.arcgis.com/ts4gk3YgS68yLGFl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Tuscaloosa Transit Authority Bus Rout…

`government.usgis_tuscaloosa_tra_services.list` · `GET /services` · passed 3/3 live tests, ~1316 ms

List the map data services published by Tuscaloosa Transit Authority Bus Route Coordinates

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_tuscaloosa_tra_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Alabama Public Transit WFL1 (Tuscaloosa Transit Authority Bus Route Coordinates)

`government.usgis_tuscaloosa_tra_top1.get` · `GET /services/Alabama_Public_Transit_WFL1/FeatureServer/3/query` · passed 3/3 live tests, ~349 ms

Alabama Public Transit WFL1, published by Tuscaloosa Transit Authority Bus Route Coordinates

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
  "action": "government.usgis_tuscaloosa_tra_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NBS Sites w labels (Tuscaloosa Transit Authority Bus Route Coordinates)

`government.usgis_tuscaloosa_tra_top3.get` · `GET /services/NBS_Sites_w_labels/FeatureServer/8/query` · passed 3/3 live tests, ~136 ms

This item highlights NBS features and terminology definitions with compound flood modeling project in the area of Mobile Bay, Alabama.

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
  "action": "government.usgis_tuscaloosa_tra_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Tuscaloosa Transit Authority Bus Ro…

`government.usgis_tuscaloosa_tra_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~69 ms

Get rows from any data layer published by Tuscaloosa Transit Authority Bus Route Coordinates

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Alabama_Public_Transit_WFL1"` |
| `layer` | yes | integer | `3` |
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
  "action": "government.usgis_tuscaloosa_tra_rows.get",
  "inputs": {
    "service": "Alabama_Public_Transit_WFL1",
    "layer": 3,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/GNIS_Named_Flowlines/FeatureServer/0/query`: failed live test: site returned an error

