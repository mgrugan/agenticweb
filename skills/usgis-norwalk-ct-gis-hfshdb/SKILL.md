# Norwalk CT GIS

Public records and map data published by Norwalk CT GIS in the United States: ParcelViewer Layers, Stormwater, Assessor BaseMap.

- **Category:** government
- **Website:** https://services2.arcgis.com/HfsHDBmkGwb1UtID/arcgis/rest/services
- **API:** https://services2.arcgis.com/HfsHDBmkGwb1UtID/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Norwalk CT GIS

`government.usgis_norwalk_ct_gis_services.list` · `GET /services` · passed 3/3 live tests, ~638 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_norwalk_ct_gis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ParcelViewer Layers (Norwalk CT GIS)

`government.usgis_norwalk_ct_gis_top1.get` · `GET /services/ParcelViewer_Layers/FeatureServer/0/query` · passed 3/3 live tests, ~168 ms

Norwalk Operational Layers used in the Norwalk Parcel Viewer application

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
  "action": "government.usgis_norwalk_ct_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Stormwater (Norwalk CT GIS)

`government.usgis_norwalk_ct_gis_top2.get` · `GET /services/Stormwater/FeatureServer/1/query` · passed 3/3 live tests, ~165 ms

Stormwater, published by Norwalk CT GIS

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
  "action": "government.usgis_norwalk_ct_gis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Assessor BaseMap (Norwalk CT GIS)

`government.usgis_norwalk_ct_gis_top3.get` · `GET /services/Assessor_BaseMap/FeatureServer/0/query` · passed 3/3 live tests, ~274 ms

Norwalk CT Parcels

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
  "action": "government.usgis_norwalk_ct_gis_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Norwalk CT GIS

`government.usgis_norwalk_ct_gis_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~54 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ParcelViewer_Layers"` |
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
  "action": "government.usgis_norwalk_ct_gis_rows.get",
  "inputs": {
    "service": "ParcelViewer_Layers",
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

