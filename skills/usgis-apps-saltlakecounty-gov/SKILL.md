# Salt Lake County Surveyor's Office

Public records and map data published by Salt Lake County Surveyor's Office in the United States: Salt Lake County Boundary, Public Land Survey System Townships.

- **Category:** government
- **Website:** https://apps.saltlakecounty.gov/slcogis/rest/services
- **API:** https://apps.saltlakecounty.gov/slcogis/rest
- **robots.txt:** 0 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Salt Lake County Surveyor's Office

`government.usgis_apps_saltlakec_services.list` · `GET /services` · passed 3/3 live tests, ~51 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_apps_saltlakec_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Salt Lake County Boundary (Salt Lake County Surveyor's Office)

`government.usgis_apps_saltlakec_top1.get` · `GET /services/Administration/MapServer/0/query` · passed 3/3 live tests, ~57 ms

Salt Lake County Boundary, published by Salt Lake County Surveyor's Office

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
  "action": "government.usgis_apps_saltlakec_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public Land Survey System Townships (Salt Lake County Surveyor's Office)

`government.usgis_apps_saltlakec_top2.get` · `GET /services/Reference/MapServer/0/query` · passed 3/3 live tests, ~303 ms

PLSS Townships in Salt Lake County maintained by the Salt Lake County Surveyor's Office.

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
  "action": "government.usgis_apps_saltlakec_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://apps.saltlakecounty.gov.

