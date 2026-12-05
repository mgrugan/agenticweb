# City of Keizer

Public records and map data published by City of Keizer in the United States: Parks, Reference, Keizer waterways.

- **Category:** government
- **Website:** https://services3.arcgis.com/hrGHbYKdjpN9Dagg/arcgis/rest/services
- **API:** https://services3.arcgis.com/hrGHbYKdjpN9Dagg/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Keizer

`government.usgis_city_of_keizer_services.list` · `GET /services` · passed 3/3 live tests, ~127 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_keizer_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parks (City of Keizer)

`government.usgis_city_of_keizer_top1.get` · `GET /services/Parks/FeatureServer/0/query` · passed 3/3 live tests, ~115 ms

Layers related to parks and attraction points in Keizer. Created 2022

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
  "action": "government.usgis_city_of_keizer_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Reference (City of Keizer)

`government.usgis_city_of_keizer_top2.get` · `GET /services/Reference/FeatureServer/11/query` · passed 3/3 live tests, ~123 ms

Reference for utility, boundaries, neighborhoods subdivisions in Keizer area. Created 2022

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
  "action": "government.usgis_city_of_keizer_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Keizer waterways (City of Keizer)

`government.usgis_city_of_keizer_top3.get` · `GET /services/Keizer_waterways/FeatureServer/12/query` · passed 3/3 live tests, ~121 ms

Waterways, Waterbodies, and Wetlands within and around Keizer.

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
  "action": "government.usgis_city_of_keizer_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Keizer

`government.usgis_city_of_keizer_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~44 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parks"` |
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
  "action": "government.usgis_city_of_keizer_rows.get",
  "inputs": {
    "service": "Parks",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

