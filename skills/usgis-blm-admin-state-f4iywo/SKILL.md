# BLM Admin State.

Public records and map data published by BLM Admin State. in the United States: Dark Canyon Wilderness Area, PermittedUraniumMines UTAGRC, Uranium Development Potential.

- **Category:** government
- **Website:** https://services7.arcgis.com/F4iYwOOvXLYhkPXF/arcgis/rest/services
- **API:** https://services7.arcgis.com/F4iYwOOvXLYhkPXF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by BLM Admin State

`government.usgis_blm_admin_stat_services.list` · `GET /services` · passed 3/3 live tests, ~983 ms

List the map data services published by BLM Admin State.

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

### Dark Canyon Wilderness Area (BLM Admin State.)

`government.usgis_blm_admin_stat_top1.get` · `GET /services/Dark_Canyon_Wilderness_Area/FeatureServer/1/query` · passed 3/3 live tests, ~110 ms

For regional analysis and display at 1:24,000.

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

### PermittedUraniumMines UTAGRC (BLM Admin State.)

`government.usgis_blm_admin_stat_top2.get` · `GET /services/PermittedUraniumMines_UTAGRC/FeatureServer/0/query` · passed 3/3 live tests, ~66 ms

This dataset contains the locations of permitted uranium mines in Utah in addition to a mine ID, type, status, name, operator, product and more. There are no constraints or warranties with regard to the use of this dataset. Source: UTAGRC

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

### Uranium Development Potential (BLM Admin State.)

`government.usgis_blm_admin_stat_top3.get` · `GET /services/Uranium_Development_Potential/FeatureServer/0/query` · passed 3/3 live tests, ~82 ms

his dataset contains the locations of uranium districts in Utah in addition to their name and potential. There are no constraints or warranties with regard to the use of this dataset. Source UTAGRC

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

`government.usgis_blm_admin_stat_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~7 ms

Get rows from any data layer published by BLM Admin State.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Dark_Canyon_Wilderness_Area"` |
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
  "action": "government.usgis_blm_admin_stat_rows.get",
  "inputs": {
    "service": "Dark_Canyon_Wilderness_Area",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

