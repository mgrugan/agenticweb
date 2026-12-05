# City of Springfield Development and Public Works

Public records and map data published by City of Springfield Development and Public Works in the United States: Springfield CE, BikePedCSR, City Limits.

- **Category:** government
- **Website:** https://services6.arcgis.com/5YJfprDR6T2FT4tY/arcgis/rest/services
- **API:** https://services6.arcgis.com/5YJfprDR6T2FT4tY/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Springfield Development and P…

`government.usgis_city_of_spring_services.list` · `GET /services` · passed 3/3 live tests, ~125 ms

List the map data services published by City of Springfield Development and Public Works

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_spring_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Springfield CE (City of Springfield Development and Public Works)

`government.usgis_city_of_spring_top1.get` · `GET /services/Springfield_CE/FeatureServer/0/query` · passed 3/3 live tests, ~158 ms

Hosted feature service for Springfield Code Enforcement. Web Mercator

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
  "action": "government.usgis_city_of_spring_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BikePedCSR (City of Springfield Development and Public Works)

`government.usgis_city_of_spring_top2.get` · `GET /services/BikePedCSR/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

Citizen service request portal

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
  "action": "government.usgis_city_of_spring_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Limits (City of Springfield Development and Public Works)

`government.usgis_city_of_spring_top3.get` · `GET /services/City_Limits/FeatureServer/0/query` · passed 3/3 live tests, ~100 ms

View the incorporated Springfield City Limits.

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
  "action": "government.usgis_city_of_spring_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Springfield Development and…

`government.usgis_city_of_spring_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

Get rows from any data layer published by City of Springfield Development and Public Works

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Springfield_CE"` |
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
  "action": "government.usgis_city_of_spring_rows.get",
  "inputs": {
    "service": "Springfield_CE",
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

