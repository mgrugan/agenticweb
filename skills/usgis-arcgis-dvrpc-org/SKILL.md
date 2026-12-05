# DVRPC

Public records and map data published by DVRPC in the United States: Municipal Boundaries lyr, All Road Bikeable Trails, DVRPC Population and Employment Forecasts.

- **Category:** government
- **Website:** https://arcgis.dvrpc.org/portal/rest/services
- **API:** https://arcgis.dvrpc.org/portal/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by DVRPC

`government.usgis_arcgis_dvrpc_services.list` · `GET /services` · passed 3/3 live tests, ~44 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arcgis_dvrpc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Municipal Boundaries lyr (DVRPC)

`government.usgis_arcgis_dvrpc_top1.get` · `GET /services/boundaries/dvrpc_mcd_phicpa/FeatureServer/0/query` · passed 3/3 live tests, ~937 ms

Municipal boundaries for DVRPC Region with Philadelphia's County Planning Areas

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
  "action": "government.usgis_arcgis_dvrpc_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### All Road Bikeable Trails (DVRPC)

`government.usgis_arcgis_dvrpc_top2.get` · `GET /services/Transportation/All_Trails/FeatureServer/0/query` · passed 3/3 live tests, ~730 ms

Contains an inventory of all known road bikeable trails in Philadelphia, as compiled for the 2013 Philadelphia Trail Master Plan.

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
  "action": "government.usgis_arcgis_dvrpc_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DVRPC Population and Employment Forecasts (DVRPC)

`government.usgis_arcgis_dvrpc_top3.get` · `GET /services/demographics/forecast_2050_mcd_v2/FeatureServer/0/query` · passed 3/3 live tests, ~968 ms

DVRPC Population and Employment Forecasts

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
  "action": "government.usgis_arcgis_dvrpc_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://arcgis.dvrpc.org.

