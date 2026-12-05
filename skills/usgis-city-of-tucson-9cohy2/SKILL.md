# City of Tucson

Public records and map data published by City of Tucson in the United States: Tree Equity Scores Tucson, FEMA Current FIRM HFL, Lots Garages Map WFL1.

- **Category:** government
- **Website:** https://services3.arcgis.com/9coHY2fvuFjG9HQX/arcgis/rest/services
- **API:** https://services3.arcgis.com/9coHY2fvuFjG9HQX/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Tucson

`government.usgis_city_of_tucson_services.list` · `GET /services` · passed 3/3 live tests, ~2413 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_tucson_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tree Equity Scores Tucson (City of Tucson)

`government.usgis_city_of_tucson_top1.get` · `GET /services/Tree_Equity_Scores_Tucson/FeatureServer/3/query` · passed 3/3 live tests, ~63 ms

This layer contains preliminary calculations for Tucson's Tree Equity Scores, calculated using American Forests' methodology.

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
  "action": "government.usgis_city_of_tucson_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FEMA Current FIRM HFL (City of Tucson)

`government.usgis_city_of_tucson_top2.get` · `GET /services/FEMA_Current_FIRM/FeatureServer/12/query` · passed 3/3 live tests, ~72 ms

Floodplain and Stormwater information for the City of Tucson.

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
  "action": "government.usgis_city_of_tucson_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Lots Garages Map WFL1 (City of Tucson)

`government.usgis_city_of_tucson_top3.get` · `GET /services/Lots_Garages_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~57 ms

Updated lots and garages map 4/16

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
  "action": "government.usgis_city_of_tucson_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Tucson

`government.usgis_city_of_tucson_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Tree_Equity_Scores_Tucson"` |
| `layer` | yes | integer | `3` |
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
  "action": "government.usgis_city_of_tucson_rows.get",
  "inputs": {
    "service": "Tree_Equity_Scores_Tucson",
    "layer": 3,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

