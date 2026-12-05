# BLM Admin State

Public records and map data published by BLM Admin State in the United States: Total Plastic Bottle per Year per Trash Wheel WFL1, Layers, ClimateChangeUMBC.

- **Category:** government
- **Website:** https://services1.arcgis.com/diQbEFavWah0WAHd/arcgis/rest/services
- **API:** https://services1.arcgis.com/diQbEFavWah0WAHd/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by BLM Admin State

`government.usgis_blm_admin_stat_services.list` · `GET /services` · passed 3/3 live tests, ~568 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_blm_admin_stat_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Total Plastic Bottle per Year per Trash Wheel WFL1 (BLM Admin State)

`government.usgis_blm_admin_stat_top1.get` · `GET /services/Total_Plastic_Bottle_per_Year_per_Trash_Wheel_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~168 ms

Total Plastic Bottle per Year per Trash Wheel WFL1, published by BLM Admin State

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
  "action": "government.usgis_blm_admin_stat_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Layers (BLM Admin State)

`government.usgis_blm_admin_stat_top2.get` · `GET /services/Layers/FeatureServer/1/query` · passed 3/3 live tests, ~173 ms

The intent of the tracking tool is to track the changes in landcover, storm drain infrastructure and all new stormwater best management practices (BMPs).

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
  "action": "government.usgis_blm_admin_stat_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ClimateChangeUMBC (BLM Admin State)

`government.usgis_blm_admin_stat_top3.get` · `GET /services/ClimateChangeUMBC/FeatureServer/0/query` · passed 3/3 live tests, ~179 ms

This service is basemap data for the UMBC Climate Change Resilience Geo-Spatial Data Hub.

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
  "action": "government.usgis_blm_admin_stat_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by BLM Admin State

`government.usgis_blm_admin_stat_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~86 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Total_Plastic_Bottle_per_Year_per_Trash_Wheel_WFL1"` |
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
  "action": "government.usgis_blm_admin_stat_rows.get",
  "inputs": {
    "service": "Total_Plastic_Bottle_per_Year_per_Trash_Wheel_WFL1",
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

