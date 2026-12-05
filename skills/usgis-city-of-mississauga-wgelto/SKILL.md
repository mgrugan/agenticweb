# City of Mississauga

Public records and map data published by City of Mississauga in the United States: CompleteCommunity, CoStar.

- **Category:** government
- **Website:** https://services.arcgis.com/WgElToYhbLt94zKA/arcgis/rest/services
- **API:** https://services.arcgis.com/WgElToYhbLt94zKA/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Mississauga

`government.usgis_city_of_missis_services.list` · `GET /services` · passed 3/3 live tests, ~326 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_missis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CompleteCommunity (City of Mississauga)

`government.usgis_city_of_missis_top1.get` · `GET /services/CompleteCommunity/FeatureServer/0/query` · passed 3/3 live tests, ~230 ms

This is the CompleteCommunity feature service.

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
  "action": "government.usgis_city_of_missis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CoStar (City of Mississauga)

`government.usgis_city_of_missis_top2.get` · `GET /services/CoStar/FeatureServer/0/query` · passed 3/3 live tests, ~223 ms

This is the CoStar feature service.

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
  "action": "government.usgis_city_of_missis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Mississauga

`government.usgis_city_of_missis_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~180 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CompleteCommunity"` |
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
  "action": "government.usgis_city_of_missis_rows.get",
  "inputs": {
    "service": "CompleteCommunity",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

