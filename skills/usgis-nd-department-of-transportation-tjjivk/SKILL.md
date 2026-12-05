# ND Department of Transportation

Public records and map data published by ND Department of Transportation in the United States: County Roads, Corporate Boundaries, PLSS Sections.

- **Category:** government
- **Website:** https://services1.arcgis.com/tJjIVkk8JJrhtEVQ/arcgis/rest/services
- **API:** https://services1.arcgis.com/tJjIVkk8JJrhtEVQ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ND Department of Transportation

`government.usgis_nd_department_services.list` · `GET /services` · passed 3/3 live tests, ~128 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nd_department_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### County Roads (ND Department of Transportation)

`government.usgis_nd_department_top1.get` · `GET /services/County_Roads/FeatureServer/17/query` · passed 3/3 live tests, ~97 ms

Contains all County and City Roads.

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
  "action": "government.usgis_nd_department_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Corporate Boundaries (ND Department of Transportation)

`government.usgis_nd_department_top2.get` · `GET /services/Corporate_Boundaries/FeatureServer/21/query` · passed 3/3 live tests, ~76 ms

These are the incorporated or municipal areas within North Dakota.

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
  "action": "government.usgis_nd_department_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PLSS Sections (ND Department of Transportation)

`government.usgis_nd_department_top3.get` · `GET /services/PLSS_Sections/FeatureServer/8/query` · passed 3/3 live tests, ~87 ms

Shows North Dakota Public Land Survey System sections.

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
  "action": "government.usgis_nd_department_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by ND Department of Transportation

`government.usgis_nd_department_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~90 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"County_Roads"` |
| `layer` | yes | integer | `17` |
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
  "action": "government.usgis_nd_department_rows.get",
  "inputs": {
    "service": "County_Roads",
    "layer": 17,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

