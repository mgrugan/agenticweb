# State of North Dakota

Public records and map data published by State of North Dakota in the United States: Esri Headquarters, ND OilGas.

- **Category:** government
- **Website:** https://services.arcgis.com/qZHw6MeShRaysmjj/arcgis/rest/services
- **API:** https://services.arcgis.com/qZHw6MeShRaysmjj/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by State of North Dakota

`government.usgis_state_of_north_services.list` · `GET /services` · passed 3/3 live tests, ~443 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_state_of_north_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Esri Headquarters (State of North Dakota)

`government.usgis_state_of_north_top1.get` · `GET /services/Esri_Corporate_Headquarters/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

Esri Headquarters, Redlands, California, USA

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
  "action": "government.usgis_state_of_north_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ND OilGas (State of North Dakota)

`government.usgis_state_of_north_top2.get` · `GET /services/ND_OilGas/FeatureServer/0/query` · passed 3/3 live tests, ~144 ms

North Dakota Oil and Gas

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
  "action": "government.usgis_state_of_north_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by State of North Dakota

`government.usgis_state_of_north_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~66 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Esri_Corporate_Headquarters"` |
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
  "action": "government.usgis_state_of_north_rows.get",
  "inputs": {
    "service": "Esri_Corporate_Headquarters",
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

