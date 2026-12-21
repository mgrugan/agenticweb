# Planning and Development GIS

Public records and map data published by Planning and Development GIS in the United States: Crawford Diamond Industrial Park, Florida Alabama Mega Site, Shoal River Ranch.

- **Category:** government
- **Website:** https://services6.arcgis.com/BAJNi3EgCdtQ1BCG/arcgis/rest/services
- **API:** https://services6.arcgis.com/BAJNi3EgCdtQ1BCG/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Planning and Development GIS

`government.usgis_planning_and_d_services.list` · `GET /services` · passed 3/3 live tests, ~2668 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_planning_and_d_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Crawford Diamond Industrial Park (Planning and Development GIS)

`government.usgis_planning_and_d_top1.get` · `GET /services/CrawfordDiamond/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

FPL-Crawford-Diamond-marketing-packet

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
  "action": "government.usgis_planning_and_d_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Florida Alabama Mega Site (Planning and Development GIS)

`government.usgis_planning_and_d_top2.get` · `GET /services/FloridaAlabama/FeatureServer/0/query` · passed 3/3 live tests, ~72 ms

FL AL Mega Site Toyota Maps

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
  "action": "government.usgis_planning_and_d_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Shoal River Ranch (Planning and Development GIS)

`government.usgis_planning_and_d_top3.get` · `GET /services/Shoal_River_Ranch2/FeatureServer/0/query` · passed 3/3 live tests, ~57 ms

Shoal River Ranch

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
  "action": "government.usgis_planning_and_d_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Planning and Development GIS

`government.usgis_planning_and_d_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~5 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CrawfordDiamond"` |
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
  "action": "government.usgis_planning_and_d_rows.get",
  "inputs": {
    "service": "CrawfordDiamond",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

