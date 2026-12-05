# Livingston Parish Public Works

Public records and map data published by Livingston Parish Public Works in the United States: HUC8, HUC10, HUC12.

- **Category:** government
- **Website:** https://services6.arcgis.com/mSEzdNclc2tW7uJE/arcgis/rest/services
- **API:** https://services6.arcgis.com/mSEzdNclc2tW7uJE/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Livingston Parish Public Works

`government.usgis_livingston_par_services.list` · `GET /services` · passed 3/3 live tests, ~113 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_livingston_par_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### HUC8 (Livingston Parish Public Works)

`government.usgis_livingston_par_top1.get` · `GET /services/HUC8/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

The Watershed Boundary Dataset (WBD) is the official set of seamless hydrologic basins in the United States. It is a companion dataset to the National Hydrology Dataset (NHD). WBD is produced and updated by the US Geological Survey (USGS) and Esri updates this layer annually. Version 2.3.1.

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
  "action": "government.usgis_livingston_par_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HUC10 (Livingston Parish Public Works)

`government.usgis_livingston_par_top2.get` · `GET /services/HUC10/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

The Watershed Boundary Dataset (WBD) is the official set of seamless hydrologic basins in the United States. It is a companion dataset to the National Hydrology Dataset (NHD). WBD is produced and updated by the US Geological Survey (USGS) and Esri updates this layer annually. Version 2.3.1.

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
  "action": "government.usgis_livingston_par_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HUC12 (Livingston Parish Public Works)

`government.usgis_livingston_par_top3.get` · `GET /services/HUC12/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

The Watershed Boundary Dataset (WBD) is the official set of seamless hydrologic basins in the United States. It is a companion dataset to the National Hydrology Dataset (NHD). WBD is produced and updated by the US Geological Survey (USGS) and Esri updates this layer annually. Version 2.3.1.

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
  "action": "government.usgis_livingston_par_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Livingston Parish Public Works

`government.usgis_livingston_par_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~94 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"HUC8"` |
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
  "action": "government.usgis_livingston_par_rows.get",
  "inputs": {
    "service": "HUC8",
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

