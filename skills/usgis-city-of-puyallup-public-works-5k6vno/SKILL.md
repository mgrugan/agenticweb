# City of Puyallup Public Works

Public records and map data published by City of Puyallup Public Works in the United States: Road Status View, Sanitary Sewer, Lahar.

- **Category:** government
- **Website:** https://services8.arcgis.com/5K6vnOH0GkPyJs6A/arcgis/rest/services
- **API:** https://services8.arcgis.com/5K6vnOH0GkPyJs6A/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Puyallup Public Works

`government.usgis_city_of_puyall_services.list` · `GET /services` · passed 3/3 live tests, ~244 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_puyall_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Road Status View (City of Puyallup Public Works)

`government.usgis_city_of_puyall_top1.get` · `GET /services/Road_Status_View/FeatureServer/0/query` · passed 3/3 live tests, ~146 ms

Simplified streets layer with road status added for viewing by the public.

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
  "action": "government.usgis_city_of_puyall_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sanitary Sewer (City of Puyallup Public Works)

`government.usgis_city_of_puyall_top2.get` · `GET /services/Sanitary_Sewer_Assets/FeatureServer/1/query` · passed 3/3 live tests, ~76 ms

Sanitary sewer assets maintained by the City of Puyallup.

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
  "action": "government.usgis_city_of_puyall_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Lahar (City of Puyallup Public Works)

`government.usgis_city_of_puyall_top3.get` · `GET /services/Lahar/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

Provide information on lahars related to volcanic hazards in Washington State.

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
  "action": "government.usgis_city_of_puyall_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Puyallup Public Works

`government.usgis_city_of_puyall_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Road_Status_View"` |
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
  "action": "government.usgis_city_of_puyall_rows.get",
  "inputs": {
    "service": "Road_Status_View",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

