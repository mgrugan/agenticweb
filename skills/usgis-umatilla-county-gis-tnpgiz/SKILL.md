# Umatilla County GIS

Public records and map data published by Umatilla County GIS in the United States: UMATILLA COUNTY FLOODPLAIN MAP WFL1, Tax Lots, City Limits.

- **Category:** government
- **Website:** https://services3.arcgis.com/tNPgIZWOB0Efvm0g/arcgis/rest/services
- **API:** https://services3.arcgis.com/tNPgIZWOB0Efvm0g/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Umatilla County GIS

`government.usgis_umatilla_count_services.list` · `GET /services` · passed 3/3 live tests, ~252 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_umatilla_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### UMATILLA COUNTY FLOODPLAIN MAP WFL1 (Umatilla County GIS)

`government.usgis_umatilla_count_top1.get` · `GET /services/UMATILLA_COUNTY_FLOODPLAIN_MAP_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~241 ms

FEMA Floodplain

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
  "action": "government.usgis_umatilla_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tax Lots (Umatilla County GIS)

`government.usgis_umatilla_count_top2.get` · `GET /services/Tax_Lots/FeatureServer/0/query` · passed 3/3 live tests, ~122 ms

Tax lots is a Umatilla County GIS layer depicting land partition and ownership within Umatilla County, Oregon updated nightly.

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
  "action": "government.usgis_umatilla_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Limits (Umatilla County GIS)

`government.usgis_umatilla_count_top3.get` · `GET /services/City_Limits_11_2021/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

City limits of cities within Umatilla County 04-01-2025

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
  "action": "government.usgis_umatilla_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Umatilla County GIS

`government.usgis_umatilla_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~40 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"UMATILLA_COUNTY_FLOODPLAIN_MAP_WFL1"` |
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
  "action": "government.usgis_umatilla_count_rows.get",
  "inputs": {
    "service": "UMATILLA_COUNTY_FLOODPLAIN_MAP_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

