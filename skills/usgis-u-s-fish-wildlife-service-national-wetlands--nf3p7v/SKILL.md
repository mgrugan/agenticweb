# U.S. Fish & Wildlife Service National Wetlands Inventory

Public records and map data published by U.S. Fish & Wildlife Service National Wetlands Inventory in the United States: Road Segment, TDOT Administrative Boundaries, TDOT Administrative Boundaries 3 Do not use.

- **Category:** government
- **Website:** https://services2.arcgis.com/nf3p7v7Zy4fTOh6M/arcgis/rest/services
- **API:** https://services2.arcgis.com/nf3p7v7Zy4fTOh6M/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Fish & Wildlife Service National…

`government.usgis_u_s_fish_wildl_services.list` · `GET /services` · passed 3/3 live tests, ~316 ms

List the map data services published by U.S. Fish & Wildlife Service National Wetlands Inventory

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_fish_wildl_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Road Segment (U.S. Fish & Wildlife Service National Wetlands Inventory)

`government.usgis_u_s_fish_wildl_top1.get` · `GET /services/Road_Segment/FeatureServer/0/query` · passed 3/3 live tests, ~51 ms

This table describes the administration and ownership of the segment of road.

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
  "action": "government.usgis_u_s_fish_wildl_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TDOT Administrative Boundaries (U.S. Fish & Wildlife Service National Wetland…

`government.usgis_u_s_fish_wildl_top2.get` · `GET /services/Administrative_Boundaries_Prod_Data/FeatureServer/0/query` · passed 3/3 live tests, ~55 ms

Administrative boundaries for TDOT public applications.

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
  "action": "government.usgis_u_s_fish_wildl_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TDOT Administrative Boundaries 3 Do not use (U.S. Fish & Wildlife Service Nat…

`government.usgis_u_s_fish_wildl_top3.get` · `GET /services/TDOT_Administrative_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~50 ms

Do not use - Administrative boundaries maintained by TDOT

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
  "action": "government.usgis_u_s_fish_wildl_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Fish & Wildlife Service Nation…

`government.usgis_u_s_fish_wildl_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~49 ms

Get rows from any data layer published by U.S. Fish & Wildlife Service National Wetlands Inventory

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Road_Segment"` |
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
  "action": "government.usgis_u_s_fish_wildl_rows.get",
  "inputs": {
    "service": "Road_Segment",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

