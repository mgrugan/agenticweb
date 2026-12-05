# Teton County GIS staff.

Public records and map data published by Teton County GIS staff. in the United States: CITY BOUNDARIES, ZONING, PLSS.

- **Category:** government
- **Website:** https://services1.arcgis.com/as6biEYkl7PaUM4Y/arcgis/rest/services
- **API:** https://services1.arcgis.com/as6biEYkl7PaUM4Y/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Teton County GIS staff

`government.usgis_teton_county_g_services.list` · `GET /services` · passed 3/3 live tests, ~192 ms

List the map data services published by Teton County GIS staff.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_teton_county_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CITY BOUNDARIES (Teton County GIS staff.)

`government.usgis_teton_county_g_top1.get` · `GET /services/CITY_LIMITS/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

This dataset is used for cartographic purposes, historic analysis, and for determining various geographic government responsibilities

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
  "action": "government.usgis_teton_county_g_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ZONING (Teton County GIS staff.)

`government.usgis_teton_county_g_top2.get` · `GET /services/ZONING_CURRENT/FeatureServer/0/query` · passed 3/3 live tests, ~169 ms

Current zoning for Teton County and incorporated cities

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
  "action": "government.usgis_teton_county_g_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PLSS (Teton County GIS staff.)

`government.usgis_teton_county_g_top3.get` · `GET /services/PLSS/FeatureServer/0/query` · passed 3/3 live tests, ~201 ms

Teton County, Idaho Public Land Survey System (Township / Range / Section) Modified to available local control.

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
  "action": "government.usgis_teton_county_g_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Teton County GIS staff

`government.usgis_teton_county_g_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~48 ms

Get rows from any data layer published by Teton County GIS staff.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CITY_LIMITS"` |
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
  "action": "government.usgis_teton_county_g_rows.get",
  "inputs": {
    "service": "CITY_LIMITS",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

