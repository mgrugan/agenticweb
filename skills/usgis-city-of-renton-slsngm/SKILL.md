# City of Renton

Public records and map data published by City of Renton in the United States: Renton City Limits, RentonDevelopments 2017 2018, RentonDevelopments 2018 2019.

- **Category:** government
- **Website:** https://services1.arcgis.com/slSNGMtvwLJi21om/arcgis/rest/services
- **API:** https://services1.arcgis.com/slSNGMtvwLJi21om/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Renton

`government.usgis_city_of_renton_services.list` · `GET /services` · passed 3/3 live tests, ~224 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_renton_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Renton City Limits (City of Renton)

`government.usgis_city_of_renton_top1.get` · `GET /services/Renton_City_Limits/FeatureServer/0/query` · passed 3/3 live tests, ~133 ms

Renton_City_Limits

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
  "action": "government.usgis_city_of_renton_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### RentonDevelopments 2017 2018 (City of Renton)

`government.usgis_city_of_renton_top2.get` · `GET /services/RentonDevelopments_2017_2018/FeatureServer/0/query` · passed 3/3 live tests, ~133 ms

Showacse developments within Renton.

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
  "action": "government.usgis_city_of_renton_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### RentonDevelopments 2018 2019 (City of Renton)

`government.usgis_city_of_renton_top3.get` · `GET /services/RentonDevelopments_2018_2019/FeatureServer/9/query` · passed 3/3 live tests, ~157 ms

Renton Developments 2018-2019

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
  "action": "government.usgis_city_of_renton_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Renton

`government.usgis_city_of_renton_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~121 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Renton_City_Limits"` |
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
  "action": "government.usgis_city_of_renton_rows.get",
  "inputs": {
    "service": "Renton_City_Limits",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

