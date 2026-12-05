# Oregon Water Resources Department

Public records and map data published by Oregon Water Resources Department in the United States: mc city limits clip, mc ugb, Lower Umatilla GWMA.

- **Category:** government
- **Website:** https://services6.arcgis.com/MQGnkVpUbcAxMorv/arcgis/rest/services
- **API:** https://services6.arcgis.com/MQGnkVpUbcAxMorv/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Oregon Water Resources Department

`government.usgis_oregon_water_r_services.list` · `GET /services` · passed 3/3 live tests, ~191 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_oregon_water_r_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Mc city limits clip (Oregon Water Resources Department)

`government.usgis_oregon_water_r_top1.get` · `GET /services/mc_city_limits/FeatureServer/0/query` · passed 3/3 live tests, ~755 ms

The use of city limits information was identified as a need for general planning purposes within ODOT. It was determined that this would be a frequently used data set that needed to be both spatially referenced and attributed in a GIS base layer. The decision was made to create a statewide coverag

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
  "action": "government.usgis_oregon_water_r_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Mc ugb (Oregon Water Resources Department)

`government.usgis_oregon_water_r_top2.get` · `GET /services/mc_ugb/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

Morrow County Urban Growth Boundaries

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
  "action": "government.usgis_oregon_water_r_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Lower Umatilla GWMA (Oregon Water Resources Department)

`government.usgis_oregon_water_r_top3.get` · `GET /services/Lower_Umatilla_GWMA/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

Based on Oregon's Groundwater Protection Act of 1989, DEQ is required to declare a Groundwater Management Area (GWMA) if area-wide groundwater contamination caused primarily by nonpoint source pollution, exceeds certain trigger levels. Because elevated nitrate levels were detected in many wells with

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
  "action": "government.usgis_oregon_water_r_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Oregon Water Resources Department

`government.usgis_oregon_water_r_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"mc_city_limits"` |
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
  "action": "government.usgis_oregon_water_r_rows.get",
  "inputs": {
    "service": "mc_city_limits",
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

