# City of Council Bluffs GIS Department

Public records and map data published by City of Council Bluffs GIS Department in the United States: Council Bluffs, IA Counties.

- **Category:** government
- **Website:** https://services7.arcgis.com/vZ9DNc0ekivgDqhT/arcgis/rest/services
- **API:** https://services7.arcgis.com/vZ9DNc0ekivgDqhT/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Council Bluffs GIS Department

`government.usgis_city_of_counci_services.list` · `GET /services` · passed 3/3 live tests, ~217 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_counci_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Council Bluffs (City of Council Bluffs GIS Department)

`government.usgis_city_of_counci_top1.get` · `GET /services/Council_Bluffs/FeatureServer/0/query` · passed 3/3 live tests, ~679 ms

Polygon featureclass containing “City & State Maks” features for the City of Council Bluffs, Iowa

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
  "action": "government.usgis_city_of_counci_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### IA Counties (City of Council Bluffs GIS Department)

`government.usgis_city_of_counci_top2.get` · `GET /services/IA_Counties/FeatureServer/0/query` · passed 3/3 live tests, ~558 ms

IA Counties, published by City of Council Bluffs GIS Department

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
  "action": "government.usgis_city_of_counci_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Council Bluffs GIS Department

`government.usgis_city_of_counci_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Council_Bluffs"` |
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
  "action": "government.usgis_city_of_counci_rows.get",
  "inputs": {
    "service": "Council_Bluffs",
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

