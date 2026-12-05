# apps.uintah.utah.gov

Public records and map data published by apps.uintah.utah.gov in the United States: UintahRoads, Township and Ranges.

- **Category:** government
- **Website:** https://apps.uintah.utah.gov/arcgis/rest/services
- **API:** https://apps.uintah.utah.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by apps.uintah.utah.gov

`government.usgis_apps_uintah_ut_services.list` · `GET /services` · passed 3/3 live tests, ~100 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_apps_uintah_ut_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### UintahRoads (apps.uintah.utah.gov)

`government.usgis_apps_uintah_ut_top1.get` · `GET /services/UintahRoads/FeatureServer/0/query` · passed 3/3 live tests, ~281 ms

Roads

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
  "action": "government.usgis_apps_uintah_ut_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Township and Ranges (apps.uintah.utah.gov)

`government.usgis_apps_uintah_ut_top2.get` · `GET /services/Reference/FeatureServer/0/query` · passed 3/3 live tests, ~3088 ms

Townships Range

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
  "action": "government.usgis_apps_uintah_ut_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by apps.uintah.utah.gov

`government.usgis_apps_uintah_ut_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~114 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"UintahRoads"` |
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
  "action": "government.usgis_apps_uintah_ut_rows.get",
  "inputs": {
    "service": "UintahRoads",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://apps.uintah.utah.gov.

