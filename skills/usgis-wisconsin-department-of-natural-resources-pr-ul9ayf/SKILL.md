# Wisconsin Department of Natural Resources - Property Planning Section

Public records and map data published by Wisconsin Department of Natural Resources - Property Planning Section in the United States: PR DISS STATE TRAIL LN 24K, WI Shooting Ranges PUBLIC VIEW, PLSS Sections.

- **Category:** government
- **Website:** https://services5.arcgis.com/Ul9AyFFeFTjf08DW/arcgis/rest/services
- **API:** https://services5.arcgis.com/Ul9AyFFeFTjf08DW/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Wisconsin Department of Natural Resou…

`government.usgis_wisconsin_depa_services.list` · `GET /services` · passed 3/3 live tests, ~539 ms

List the map data services published by Wisconsin Department of Natural Resources - Property Planning Section

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wisconsin_depa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PR DISS STATE TRAIL LN 24K (Wisconsin Department of Natural Resources - Prope…

`government.usgis_wisconsin_depa_top1.get` · `GET /services/PR_DISS_STATE_TRAIL_LN_24K/FeatureServer/0/query` · passed 3/3 live tests, ~170 ms

WILL BE SUPERSEDED BY STATE TRAIL SEGMENTS LAYER. Wisconsin State Trails. Segments are merged by trail name.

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
  "action": "government.usgis_wisconsin_depa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Wisconsin Department of Natural Res…

`government.usgis_wisconsin_depa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~29 ms

Get rows from any data layer published by Wisconsin Department of Natural Resources - Property Planning Section

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PR_DISS_STATE_TRAIL_LN_24K"` |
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
  "action": "government.usgis_wisconsin_depa_rows.get",
  "inputs": {
    "service": "PR_DISS_STATE_TRAIL_LN_24K",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/WI_Public_Shooting_Ranges_PUBLIC_VIEW/FeatureServer/0/query`: failed live test: site returned an error
- `/services/PLSS_Sections/FeatureServer/0/query`: failed live test: site returned an error

