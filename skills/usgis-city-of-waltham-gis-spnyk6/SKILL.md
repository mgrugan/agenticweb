# City of Waltham GIS

Public records and map data published by City of Waltham GIS in the United States: AGOL Recycling, AGOL WaterSystem, Water System 2019.

- **Category:** government
- **Website:** https://services6.arcgis.com/SpNYK6pN3acD9Oll/arcgis/rest/services
- **API:** https://services6.arcgis.com/SpNYK6pN3acD9Oll/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Waltham GIS

`government.usgis_city_of_waltha_services.list` · `GET /services` · passed 3/3 live tests, ~229 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_waltha_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AGOL Recycling (City of Waltham GIS)

`government.usgis_city_of_waltha_top1.get` · `GET /services/AGOL_Recycling/FeatureServer/0/query` · passed 3/3 live tests, ~274 ms

City of Waltham Recycling, Trash, and Yard Waste Pickup Map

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
  "action": "government.usgis_city_of_waltha_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### AGOL WaterSystem (City of Waltham GIS)

`government.usgis_city_of_waltha_top2.get` · `GET /services/AGOL_WaterSystem/FeatureServer/0/query` · passed 3/3 live tests, ~163 ms

Water system map for general viewing purposes. Basemap for Water System application.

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
  "action": "government.usgis_city_of_waltha_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Water System 2019 (City of Waltham GIS)

`government.usgis_city_of_waltha_top3.get` · `GET /services/Water_System_2019/FeatureServer/0/query` · passed 3/3 live tests, ~162 ms

Water system service for data viewing only.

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
  "action": "government.usgis_city_of_waltha_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Waltham GIS

`government.usgis_city_of_waltha_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~37 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"AGOL_Recycling"` |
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
  "action": "government.usgis_city_of_waltha_rows.get",
  "inputs": {
    "service": "AGOL_Recycling",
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

