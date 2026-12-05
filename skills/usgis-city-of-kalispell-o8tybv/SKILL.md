# City of Kalispell

Public records and map data published by City of Kalispell in the United States: Sewer Infrastructure, Streets Infrastructure, Streets And POI Labels.

- **Category:** government
- **Website:** https://services6.arcgis.com/o8tYBvi7zCbkyszZ/arcgis/rest/services
- **API:** https://services6.arcgis.com/o8tYBvi7zCbkyszZ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Kalispell

`government.usgis_city_of_kalisp_services.list` · `GET /services` · passed 3/3 live tests, ~138 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_kalisp_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Sewer Infrastructure (City of Kalispell)

`government.usgis_city_of_kalisp_top1.get` · `GET /services/Sewer_Infrastructure/FeatureServer/56/query` · passed 3/3 live tests, ~83 ms

Sewer Infrastructure for the City of Kalispell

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
  "action": "government.usgis_city_of_kalisp_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Streets Infrastructure (City of Kalispell)

`government.usgis_city_of_kalisp_top2.get` · `GET /services/Streets_Infrastructure/FeatureServer/53/query` · passed 3/3 live tests, ~81 ms

Streets Infrastructure for the City of Kalispell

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
  "action": "government.usgis_city_of_kalisp_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Streets And POI Labels (City of Kalispell)

`government.usgis_city_of_kalisp_top3.get` · `GET /services/Streets_And_POI_Labels/FeatureServer/0/query` · passed 3/3 live tests, ~82 ms

Labels for streets and points of interest in the City of Kalispell for use with maps which use the Nearmap WMS service as a basemap.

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
  "action": "government.usgis_city_of_kalisp_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Kalispell

`government.usgis_city_of_kalisp_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~40 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Sewer_Infrastructure"` |
| `layer` | yes | integer | `56` |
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
  "action": "government.usgis_city_of_kalisp_rows.get",
  "inputs": {
    "service": "Sewer_Infrastructure",
    "layer": 56,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

