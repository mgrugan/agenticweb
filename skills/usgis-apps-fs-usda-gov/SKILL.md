# null

Public records and map data published by null in the United States: USFS Roads, USFS Recreation Opportunities - PCT, US Counties and Equivalent Governmental Units.

- **Category:** government
- **Website:** https://apps.fs.usda.gov/arcx/rest/services
- **API:** https://apps.fs.usda.gov/arcx/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by null

`government.usgis_apps_fs_usda_services.list` · `GET /services` · passed 3/3 live tests, ~197 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_apps_fs_usda_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### USFS Roads (null)

`government.usgis_apps_fs_usda_top1.get` · `GET /services/EDW/EDW_MVUM_01/MapServer/1/query` · passed 3/3 live tests, ~71 ms

USFS Roads, published by null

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
  "action": "government.usgis_apps_fs_usda_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### USFS Recreation Opportunities - PCT (null)

`government.usgis_apps_fs_usda_top2.get` · `GET /services/EDW/EDW_RecreationOpportunities_01/MapServer/0/query` · passed 3/3 live tests, ~92 ms

This layer is a subset of the USFS EDW Data for National Recreation Opportunities, which is normally displayed on the Interactive Visitor Map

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
  "action": "government.usgis_apps_fs_usda_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### US Counties and Equivalent Governmental Units (null)

`government.usgis_apps_fs_usda_top3.get` · `GET /services/EDW/EDW_County_01/MapServer/0/query` · passed 3/3 live tests, ~161 ms

US Counties and Equivalent Governmental Units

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
  "action": "government.usgis_apps_fs_usda_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://apps.fs.usda.gov.

