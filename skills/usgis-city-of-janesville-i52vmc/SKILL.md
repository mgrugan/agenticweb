# City of Janesville

Public records and map data published by City of Janesville in the United States: OpenDataHub Utility, OpenDataHub.

- **Category:** government
- **Website:** https://services2.arcgis.com/i52vmcFqzIWK9plW/arcgis/rest/services
- **API:** https://services2.arcgis.com/i52vmcFqzIWK9plW/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Janesville

`government.usgis_city_of_janesv_services.list` · `GET /services` · passed 3/3 live tests, ~355 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_janesv_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### OpenDataHub Utility (City of Janesville)

`government.usgis_city_of_janesv_top1.get` · `GET /services/OpenDataHub_Utility/FeatureServer/1/query` · passed 3/3 live tests, ~149 ms

City of Janesville Utility Data for the Open Data Hub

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
  "action": "government.usgis_city_of_janesv_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OpenDataHub (City of Janesville)

`government.usgis_city_of_janesv_top2.get` · `GET /services/OpenDataHub/FeatureServer/1/query` · passed 3/3 live tests, ~78 ms

City of Janesville Data for the Open Data Portal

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
  "action": "government.usgis_city_of_janesv_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Janesville

`government.usgis_city_of_janesv_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~39 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"OpenDataHub_Utility"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_city_of_janesv_rows.get",
  "inputs": {
    "service": "OpenDataHub_Utility",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

