# Layer developed using data from the City of Alexandria.

Public records and map data published by Layer developed using data from the City of Alexandria. in the United States: AlexRenew Force Mains, AlexRenew Interceptors, 2026 Service Area Map WFL1.

- **Category:** government
- **Website:** https://services8.arcgis.com/gPxDs3sbKpglnSk7/arcgis/rest/services
- **API:** https://services8.arcgis.com/gPxDs3sbKpglnSk7/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Layer developed using data from the C…

`government.usgis_layer_develope_services.list` · `GET /services` · passed 3/3 live tests, ~118 ms

List the map data services published by Layer developed using data from the City of Alexandria.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_layer_develope_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AlexRenew Force Mains (Layer developed using data from the City of Alexandria.)

`government.usgis_layer_develope_top1.get` · `GET /services/AlexRenew_Interceptors/FeatureServer/5/query` · passed 3/3 live tests, ~91 ms

Line layer depicting the locations of AlexRenew-owned force mains in Alexandria.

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
  "action": "government.usgis_layer_develope_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### AlexRenew Interceptors (Layer developed using data from the City of Alexandria.)

`government.usgis_layer_develope_top2.get` · `GET /services/AlexRenew_Interceptors_2/FeatureServer/6/query` · passed 3/3 live tests, ~92 ms

Line layer depicting the locations of AlexRenew-owned interceptors in Alexandria. Interceptors transfer wastewater to AlexRenew for treatment.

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
  "action": "government.usgis_layer_develope_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 2026 Service Area Map WFL1 (Layer developed using data from the City of Alexa…

`government.usgis_layer_develope_top3.get` · `GET /services/2026_Service_Area_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~82 ms

Map of the area AlexRenew serves, including AlexRenew sewersheds, Alexandria's legacy combined sewage areas, combined sewage outfalls, AlexRenew-owned interceptors, the RiverRenew tunnel, pumping stations, and sewers from Fairfax County that feed into AlexRenew.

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
  "action": "government.usgis_layer_develope_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Layer developed using data from the…

`government.usgis_layer_develope_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~40 ms

Get rows from any data layer published by Layer developed using data from the City of Alexandria.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"AlexRenew_Interceptors"` |
| `layer` | yes | integer | `5` |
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
  "action": "government.usgis_layer_develope_rows.get",
  "inputs": {
    "service": "AlexRenew_Interceptors",
    "layer": 5,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

