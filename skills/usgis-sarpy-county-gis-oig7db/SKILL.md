# Sarpy County GIS

Public records and map data published by Sarpy County GIS in the United States: Outdoor Warning Siren Coverage Area, Election - Polling Places, Aerial Mosaics - 2022.

- **Category:** government
- **Website:** https://services.arcgis.com/OiG7dbwhQEWoy77N/arcgis/rest/services
- **API:** https://services.arcgis.com/OiG7dbwhQEWoy77N/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Sarpy County GIS

`government.usgis_sarpy_county_g_services.list` · `GET /services` · passed 3/3 live tests, ~383 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_sarpy_county_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Outdoor Warning Siren Coverage Area (Sarpy County GIS)

`government.usgis_sarpy_county_g_top1.get` · `GET /services/Sirens_and_Swaths_view_ACTIVE/FeatureServer/0/query` · passed 3/3 live tests, ~180 ms

Outdoor Warning Siren Coverage Area, published by Sarpy County GIS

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
  "action": "government.usgis_sarpy_county_g_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Election - Polling Places (Sarpy County GIS)

`government.usgis_sarpy_county_g_top2.get` · `GET /services/ElectionAdmin_BV_vw/FeatureServer/0/query` · passed 3/3 live tests, ~124 ms

Sarpy County Polling Places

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
  "action": "government.usgis_sarpy_county_g_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Aerial Mosaics - 2022 (Sarpy County GIS)

`government.usgis_sarpy_county_g_top3.get` · `GET /services/AerialMosaics2020/FeatureServer/0/query` · passed 3/3 live tests, ~146 ms

2022 aerial photo mosaics for Sarpy County, Nebraska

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
  "action": "government.usgis_sarpy_county_g_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Sarpy County GIS

`government.usgis_sarpy_county_g_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~150 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Sirens_and_Swaths_view_ACTIVE"` |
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
  "action": "government.usgis_sarpy_county_g_rows.get",
  "inputs": {
    "service": "Sirens_and_Swaths_view_ACTIVE",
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

