# U.S. Fish & Wildlife Service National Wetlands Inventory

Public records and map data published by U.S. Fish & Wildlife Service National Wetlands Inventory in the United States: MD Streets, National Wetlands Inventoryselection, Traffic Points.

- **Category:** government
- **Website:** https://services8.arcgis.com/tYbyA2CnUcjfSnwp/arcgis/rest/services
- **API:** https://services8.arcgis.com/tYbyA2CnUcjfSnwp/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Fish & Wildlife Service National…

`government.usgis_u_s_fish_wildl_services.list` · `GET /services` · passed 3/3 live tests, ~455 ms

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

### MD Streets (U.S. Fish & Wildlife Service National Wetlands Inventory)

`government.usgis_u_s_fish_wildl_top1.get` · `GET /services/MD_Streets/FeatureServer/0/query` · passed 3/3 live tests, ~131 ms

Maryland state street centerlines.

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

### National Wetlands Inventoryselection (U.S. Fish & Wildlife Service National W…

`government.usgis_u_s_fish_wildl_top2.get` · `GET /services/National_Wetlands_Inventoryselection/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

The present goal of the Service is to provide the citizens of the United States and its Trust Territories with current geospatially referenced information on the status, extent, characteristics and functions of wetlands, riparian, deepwater and related aquatic habitats in priority areas to promote t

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

### Traffic Points (U.S. Fish & Wildlife Service National Wetlands Inventory)

`government.usgis_u_s_fish_wildl_top3.get` · `GET /services/Traffic_Points/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

This point-layer stores traffic monitoring data such as historical AADTs, Class AADTs, and Truck Percentages.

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

`government.usgis_u_s_fish_wildl_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~92 ms

Get rows from any data layer published by U.S. Fish & Wildlife Service National Wetlands Inventory

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MD_Streets"` |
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
    "service": "MD_Streets",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

