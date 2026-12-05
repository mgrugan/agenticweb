# Village of Algonquin

Public records and map data published by Village of Algonquin in the United States: Spring Cleanup, Compliance Check, RoadClose.

- **Category:** government
- **Website:** https://services1.arcgis.com/N7zvcTAEP149PRCk/arcgis/rest/services
- **API:** https://services1.arcgis.com/N7zvcTAEP149PRCk/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Village of Algonquin

`government.usgis_village_of_alg_services.list` · `GET /services` · passed 3/3 live tests, ~197 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_village_of_alg_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Spring Cleanup (Village of Algonquin)

`government.usgis_village_of_alg_top1.get` · `GET /services/Spring_Cleanup/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

Free leaf and brush collection Schedule in Algonquin, Illinois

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
  "action": "government.usgis_village_of_alg_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Compliance Check (Village of Algonquin)

`government.usgis_village_of_alg_top2.get` · `GET /services/service_020a5a9932f94884b364f81c4305e023/FeatureServer/0/query` · passed 3/3 live tests, ~228 ms

Compliance Check, published by Village of Algonquin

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
  "action": "government.usgis_village_of_alg_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### RoadClose (Village of Algonquin)

`government.usgis_village_of_alg_top3.get` · `GET /services/RoadClose/FeatureServer/0/query` · passed 3/3 live tests, ~159 ms

Road Closures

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
  "action": "government.usgis_village_of_alg_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Village of Algonquin

`government.usgis_village_of_alg_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~100 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Spring_Cleanup"` |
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
  "action": "government.usgis_village_of_alg_rows.get",
  "inputs": {
    "service": "Spring_Cleanup",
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

