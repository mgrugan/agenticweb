# City of Norfolk Department of Public Works

Public records and map data published by City of Norfolk Department of Public Works in the United States: Parking Lots and Garages, HRT Ferry Route, Light Rail Stations.

- **Category:** government
- **Website:** https://services2.arcgis.com/fUAsosS8WXl3mXcn/arcgis/rest/services
- **API:** https://services2.arcgis.com/fUAsosS8WXl3mXcn/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Norfolk Department of Public …

`government.usgis_city_of_norfol_services.list` · `GET /services` · passed 3/3 live tests, ~705 ms

List the map data services published by City of Norfolk Department of Public Works

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_norfol_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parking Lots and Garages (City of Norfolk Department of Public Works)

`government.usgis_city_of_norfol_top1.get` · `GET /services/Norfolk_Parking_Map_New_WFL1/FeatureServer/6/query` · passed 3/3 live tests, ~110 ms

Parking Lots and Garages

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
  "action": "government.usgis_city_of_norfol_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HRT Ferry Route (City of Norfolk Department of Public Works)

`government.usgis_city_of_norfol_top2.get` · `GET /services/HRT_Ferry_Route/FeatureServer/0/query` · passed 3/3 live tests, ~174 ms

HRT Ferry Route for Elizabeth river between Norfolk and Portsmouth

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
  "action": "government.usgis_city_of_norfol_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Light Rail Stations (City of Norfolk Department of Public Works)

`government.usgis_city_of_norfol_top3.get` · `GET /services/Light_Rail_Stations/FeatureServer/0/query` · passed 3/3 live tests, ~129 ms

Incorporation into the City of Norfolk GIS of the Light Rail Stations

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
  "action": "government.usgis_city_of_norfol_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Norfolk Department of Publi…

`government.usgis_city_of_norfol_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~69 ms

Get rows from any data layer published by City of Norfolk Department of Public Works

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Norfolk_Parking_Map_New_WFL1"` |
| `layer` | yes | integer | `6` |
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
  "action": "government.usgis_city_of_norfol_rows.get",
  "inputs": {
    "service": "Norfolk_Parking_Map_New_WFL1",
    "layer": 6,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

