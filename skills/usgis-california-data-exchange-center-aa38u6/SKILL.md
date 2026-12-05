# California Data Exchange Center

Public records and map data published by California Data Exchange Center in the United States: GroundwaterLevelPercentileClass gdb, CA GW Basins and Counties, CA Basins Counties HRs.

- **Category:** government
- **Website:** https://services.arcgis.com/aa38u6OgfNoCkTJ6/arcgis/rest/services
- **API:** https://services.arcgis.com/aa38u6OgfNoCkTJ6/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California Data Exchange Center

`government.usgis_california_dat_services.list` · `GET /services` · passed 3/3 live tests, ~942 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_california_dat_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### GroundwaterLevelPercentileClass gdb (California Data Exchange Center)

`government.usgis_california_dat_top1.get` · `GET /services/GroundwaterLevelPercentileClass_gdb/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

Draft Groundwater Level Percentile Class Statistics for SGMA Data Viewer.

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
  "action": "government.usgis_california_dat_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CA GW Basins and Counties (California Data Exchange Center)

`government.usgis_california_dat_top2.get` · `GET /services/CA_GW_Basins_and_Counties/FeatureServer/0/query` · passed 3/3 live tests, ~693 ms

Combined CA GW Basins and Counties for California's Groundwater Live.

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
  "action": "government.usgis_california_dat_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CA Basins Counties HRs (California Data Exchange Center)

`government.usgis_california_dat_top3.get` · `GET /services/CA_Basins_Counties_HRs/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

California Bulletin 118 groundwater basins, counties, and hydrologic regions in one layer.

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
  "action": "government.usgis_california_dat_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by California Data Exchange Center

`government.usgis_california_dat_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~89 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"GroundwaterLevelPercentileClass_gdb"` |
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
  "action": "government.usgis_california_dat_rows.get",
  "inputs": {
    "service": "GroundwaterLevelPercentileClass_gdb",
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

