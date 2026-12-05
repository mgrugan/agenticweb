# webgis.westerville.org

Public records and map data published by webgis.westerville.org in the United States: COMM - Public Safety - Crime Offenses, DailyCFSStreets.

- **Category:** government
- **Website:** https://webgis.westerville.org/public/rest/services
- **API:** https://webgis.westerville.org/public/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by webgis.westerville.org

`government.usgis_webgis_westerv_services.list` · `GET /services` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_webgis_westerv_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### COMM - Public Safety - Crime Offenses (webgis.westerville.org)

`government.usgis_webgis_westerv_top1.get` · `GET /services/TransparencyHub/CrimeOffenses/FeatureServer/0/query` · passed 3/3 live tests, ~411 ms

Crime offenses for data transparency projects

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
  "action": "government.usgis_webgis_westerv_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DailyCFSStreets (webgis.westerville.org)

`government.usgis_webgis_westerv_top2.get` · `GET /services/TransparencyHub/DailyCFSStreets/FeatureServer/0/query` · passed 3/3 live tests, ~292 ms

DailyCFSStreets, published by webgis.westerville.org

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
  "action": "government.usgis_webgis_westerv_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://webgis.westerville.org.

