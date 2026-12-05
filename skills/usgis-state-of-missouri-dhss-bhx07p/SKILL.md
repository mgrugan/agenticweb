# State of Missouri - DHSS

Public records and map data published by State of Missouri - DHSS in the United States: SHCSA Application, SHCSA Application Public View, Map 2 WFL1.

- **Category:** government
- **Website:** https://services9.arcgis.com/bhx07PoUtQqiCAKf/arcgis/rest/services
- **API:** https://services9.arcgis.com/bhx07PoUtQqiCAKf/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by State of Missouri - DHSS

`government.usgis_state_of_misso_services.list` · `GET /services` · passed 3/3 live tests, ~1897 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_state_of_misso_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SHCSA Application (State of Missouri - DHSS)

`government.usgis_state_of_misso_top1.get` · `GET /services/service_5d7862f4d8ac470e870c5e57b3c4c195/FeatureServer/0/query` · passed 3/3 live tests, ~360 ms

Feature Layer for the SHCSA Registration Application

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
  "action": "government.usgis_state_of_misso_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SHCSA Application Public View (State of Missouri - DHSS)

`government.usgis_state_of_misso_top2.get` · `GET /services/SHCSA_Application_Public_View/FeatureServer/0/query` · passed 3/3 live tests, ~181 ms

Feature Layer for the SHCSA Public Dashboard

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
  "action": "government.usgis_state_of_misso_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Map 2 WFL1 (State of Missouri - DHSS)

`government.usgis_state_of_misso_top3.get` · `GET /services/Map_2_WFL1/FeatureServer/15/query` · passed 3/3 live tests, ~111 ms

fixing colors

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
  "action": "government.usgis_state_of_misso_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by State of Missouri - DHSS

`government.usgis_state_of_misso_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~121 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"service_5d7862f4d8ac470e870c5e57b3c4c195"` |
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
  "action": "government.usgis_state_of_misso_rows.get",
  "inputs": {
    "service": "service_5d7862f4d8ac470e870c5e57b3c4c195",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

