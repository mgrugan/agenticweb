# Milwaukie GIS

Public records and map data published by Milwaukie GIS in the United States: COM Zoning SDE, StoryMapUploadFeatures.

- **Category:** government
- **Website:** https://services6.arcgis.com/8e6aYcxt8yhvXvO9/arcgis/rest/services
- **API:** https://services6.arcgis.com/8e6aYcxt8yhvXvO9/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Milwaukie GIS

`government.usgis_milwaukie_gis_services.list` · `GET /services` · passed 3/3 live tests, ~139 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_milwaukie_gis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### COM Zoning SDE (Milwaukie GIS)

`government.usgis_milwaukie_gis_top1.get` · `GET /services/COM_Zoning_SDE/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

Milwaukie Landuse Features for Public Landuse Map.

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
  "action": "government.usgis_milwaukie_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### StoryMapUploadFeatures (Milwaukie GIS)

`government.usgis_milwaukie_gis_top2.get` · `GET /services/StoryMapUploadFeatures/FeatureServer/0/query` · passed 3/3 live tests, ~118 ms

Map contains a series of layers intended to be used in the Public Works story map. Contains streets, trees, and waste/storm/fresh water infrastructure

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
  "action": "government.usgis_milwaukie_gis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Milwaukie GIS

`government.usgis_milwaukie_gis_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~27 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"COM_Zoning_SDE"` |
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
  "action": "government.usgis_milwaukie_gis_rows.get",
  "inputs": {
    "service": "COM_Zoning_SDE",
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

