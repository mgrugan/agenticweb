# City of Taylor and HDR

Public records and map data published by City of Taylor and HDR in the United States: Water Distribution System, Wastewater Collection System, Alley Survey 2021.

- **Category:** government
- **Website:** https://services7.arcgis.com/SQVxkeGOcRYhZqOD/arcgis/rest/services
- **API:** https://services7.arcgis.com/SQVxkeGOcRYhZqOD/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Taylor and HDR

`government.usgis_city_of_taylor_services.list` · `GET /services` · passed 3/3 live tests, ~316 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_taylor_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Water Distribution System (City of Taylor and HDR)

`government.usgis_city_of_taylor_top1.get` · `GET /services/Water_Distribution_System/FeatureServer/14/query` · passed 3/3 live tests, ~93 ms

Water Distribution System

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
  "action": "government.usgis_city_of_taylor_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Wastewater Collection System (City of Taylor and HDR)

`government.usgis_city_of_taylor_top2.get` · `GET /services/Wastewater_Collection_System/FeatureServer/22/query` · passed 3/3 live tests, ~133 ms

City of Taylor's Wastewater Collection System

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
  "action": "government.usgis_city_of_taylor_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Alley Survey 2021 (City of Taylor and HDR)

`government.usgis_city_of_taylor_top3.get` · `GET /services/Alley_Survey_2021/FeatureServer/0/query` · passed 3/3 live tests, ~147 ms

City of Taylor - Alley Survey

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
  "action": "government.usgis_city_of_taylor_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Taylor and HDR

`government.usgis_city_of_taylor_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Water_Distribution_System"` |
| `layer` | yes | integer | `14` |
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
  "action": "government.usgis_city_of_taylor_rows.get",
  "inputs": {
    "service": "Water_Distribution_System",
    "layer": 14,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

