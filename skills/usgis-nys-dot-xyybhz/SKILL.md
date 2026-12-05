# NYS DOT

Public records and map data published by NYS DOT in the United States: UPWP 2023 2024 MTAFixed WFL1, NYMTC region, TAZ 2055 v2 WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/XYYbHZEGlLw0p2gz/arcgis/rest/services
- **API:** https://services1.arcgis.com/XYYbHZEGlLw0p2gz/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYS DOT

`government.usgis_nys_dot_xyybhz_services.list` · `GET /services` · passed 3/3 live tests, ~296 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nys_dot_xyybhz_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### UPWP 2023 2024 MTAFixed WFL1 (NYS DOT)

`government.usgis_nys_dot_xyybhz_top1.get` · `GET /services/UPWP_2023_2024__MTAFixed_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~101 ms

UPWP 2023 2024 MTAFixed WFL1, published by NYS DOT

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
  "action": "government.usgis_nys_dot_xyybhz_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TAZ 2055 v2 WFL1 (NYS DOT)

`government.usgis_nys_dot_xyybhz_top3.get` · `GET /services/TAZ_2055_v2_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~121 ms

TAZ 2055 v2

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
  "action": "government.usgis_nys_dot_xyybhz_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NYS DOT

`government.usgis_nys_dot_xyybhz_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~86 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"UPWP_2023_2024__MTAFixed_WFL1"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_nys_dot_xyybhz_rows.get",
  "inputs": {
    "service": "UPWP_2023_2024__MTAFixed_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/NYMTC_region/FeatureServer/0/query`: failed live test: site returned an error

