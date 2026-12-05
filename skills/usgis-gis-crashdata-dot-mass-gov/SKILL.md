# gis.crashdata.dot.mass.gov

Public records and map data published by gis.crashdata.dot.mass.gov in the United States: 2025 Vehicle Level Crash Details, 2021 Crashes, 2022 Crashes.

- **Category:** government
- **Website:** https://gis.crashdata.dot.mass.gov/arcgis/rest/services
- **API:** https://gis.crashdata.dot.mass.gov/arcgis/rest
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.crashdata.dot.mass.gov

`government.usgis_gis_crashdata_services.list` · `GET /services` · passed 3/3 live tests, ~77 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_crashdata_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 2025 Vehicle Level Crash Details (gis.crashdata.dot.mass.gov)

`government.usgis_gis_crashdata_top1.get` · `GET /services/MassDOT/MASSDOT_ODP_OPEN_2025/FeatureServer/0/query` · passed 3/3 live tests, ~180 ms

This dataset contains crash details for the stated time period.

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
  "action": "government.usgis_gis_crashdata_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 2021 Crashes (gis.crashdata.dot.mass.gov)

`government.usgis_gis_crashdata_top2.get` · `GET /services/MassDOT/MASSDOT_ODP_OPEN_2021/FeatureServer/0/query` · passed 3/3 live tests, ~249 ms

This dataset contains crash details for the stated time period.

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
  "action": "government.usgis_gis_crashdata_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 2022 Crashes (gis.crashdata.dot.mass.gov)

`government.usgis_gis_crashdata_top3.get` · `GET /services/MassDOT/MASSDOT_ODP_OPEN_2022/FeatureServer/0/query` · passed 3/3 live tests, ~153 ms

This dataset contains crash details for the stated time period.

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
  "action": "government.usgis_gis_crashdata_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.crashdata.dot.mass.gov.

