# City of Kent GIS

Public records and map data published by City of Kent GIS in the United States: PUB ADMIN CityLimits, PUB TRAN StreetCenterlines, RegionalTrails.

- **Category:** government
- **Website:** https://services3.arcgis.com/AME2ELqJ7UG0JjrU/arcgis/rest/services
- **API:** https://services3.arcgis.com/AME2ELqJ7UG0JjrU/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Kent GIS

`government.usgis_city_of_kent_g_services.list` · `GET /services` · passed 3/3 live tests, ~170 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_kent_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PUB ADMIN CityLimits (City of Kent GIS)

`government.usgis_city_of_kent_g_top1.get` · `GET /services/PUB_ADMIN_CityLimits/FeatureServer/0/query` · passed 3/3 live tests, ~100 ms

PUB ADMIN CityLimits, published by City of Kent GIS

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
  "action": "government.usgis_city_of_kent_g_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PUB TRAN StreetCenterlines (City of Kent GIS)

`government.usgis_city_of_kent_g_top2.get` · `GET /services/PUB_TRAN_StreetCenterlines/FeatureServer/0/query` · passed 3/3 live tests, ~83 ms

Public and private streets inside and surrounding the City of Kent.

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
  "action": "government.usgis_city_of_kent_g_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### RegionalTrails (City of Kent GIS)

`government.usgis_city_of_kent_g_top3.get` · `GET /services/RegionalTrails/FeatureServer/0/query` · passed 3/3 live tests, ~93 ms

Regional Trail system in the City of Kent.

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
  "action": "government.usgis_city_of_kent_g_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Kent GIS

`government.usgis_city_of_kent_g_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~23 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PUB_ADMIN_CityLimits"` |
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
  "action": "government.usgis_city_of_kent_g_rows.get",
  "inputs": {
    "service": "PUB_ADMIN_CityLimits",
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

