# EEA GIS

Public records and map data published by EEA GIS in the United States: SRTS online map2, Somerville Flooding Precipitation WFL1, Davis Square Interactive Map.

- **Category:** government
- **Website:** https://services7.arcgis.com/Tco18eJkayyK2DZU/arcgis/rest/services
- **API:** https://services7.arcgis.com/Tco18eJkayyK2DZU/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by EEA GIS

`government.usgis_eea_gis_tco18e_services.list` · `GET /services` · passed 3/3 live tests, ~157 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_eea_gis_tco18e_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SRTS online map2 (EEA GIS)

`government.usgis_eea_gis_tco18e_top1.get` · `GET /services/SRTS_online_map2/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

Map of Somerville Safe Routes to School resources.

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
  "action": "government.usgis_eea_gis_tco18e_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Somerville Flooding Precipitation WFL1 (EEA GIS)

`government.usgis_eea_gis_tco18e_top2.get` · `GET /services/Somerville_Flooding___Precipitation_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~103 ms

Flood Depth Modeling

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
  "action": "government.usgis_eea_gis_tco18e_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Davis Square Interactive Map (EEA GIS)

`government.usgis_eea_gis_tco18e_top3.get` · `GET /services/Davis_Square_Interactive_Map/FeatureServer/1/query` · passed 3/3 live tests, ~119 ms

This map contains base layers for DS residents to easily identify areas within the neighborhood.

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
  "action": "government.usgis_eea_gis_tco18e_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by EEA GIS

`government.usgis_eea_gis_tco18e_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SRTS_online_map2"` |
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
  "action": "government.usgis_eea_gis_tco18e_rows.get",
  "inputs": {
    "service": "SRTS_online_map2",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

