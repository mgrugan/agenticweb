# National Park Service Harpers Ferry

Public records and map data published by National Park Service Harpers Ferry in the United States: ElCaminoReal, CattleTrails, ChisholmTrail.

- **Category:** government
- **Website:** https://services4.arcgis.com/elXTloBrdXKBv3F4/arcgis/rest/services
- **API:** https://services4.arcgis.com/elXTloBrdXKBv3F4/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by National Park Service Harpers Ferry

`government.usgis_national_park_services.list` · `GET /services` · passed 3/3 live tests, ~177 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_national_park_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ElCaminoReal (National Park Service Harpers Ferry)

`government.usgis_national_park_top1.get` · `GET /services/ElCaminoReal/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

El Camino Real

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
  "action": "government.usgis_national_park_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CattleTrails (National Park Service Harpers Ferry)

`government.usgis_national_park_top2.get` · `GET /services/CattleTrails/FeatureServer/0/query` · passed 3/3 live tests, ~172 ms

Cattle Trails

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
  "action": "government.usgis_national_park_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ChisholmTrail (National Park Service Harpers Ferry)

`government.usgis_national_park_top3.get` · `GET /services/ChisholmTrail/FeatureServer/0/query` · passed 3/3 live tests, ~103 ms

Chisholm Trail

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
  "action": "government.usgis_national_park_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by National Park Service Harpers Ferry

`government.usgis_national_park_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~39 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ElCaminoReal"` |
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
  "action": "government.usgis_national_park_rows.get",
  "inputs": {
    "service": "ElCaminoReal",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services4.arcgis.com.

