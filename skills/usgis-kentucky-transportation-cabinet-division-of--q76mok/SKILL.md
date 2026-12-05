# Kentucky Transportation Cabinet: Division of Planning

Public records and map data published by Kentucky Transportation Cabinet: Division of Planning in the United States: Star Hill Farm Roads, HUC.

- **Category:** government
- **Website:** https://services6.arcgis.com/Q76MOkzaZ1NA2cDQ/arcgis/rest/services
- **API:** https://services6.arcgis.com/Q76MOkzaZ1NA2cDQ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Kentucky Transportation Cabinet: Divi…

`government.usgis_kentucky_trans_services.list` · `GET /services` · passed 3/3 live tests, ~138 ms

List the map data services published by Kentucky Transportation Cabinet: Division of Planning

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_kentucky_trans_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Star Hill Farm Roads (Kentucky Transportation Cabinet: Division of Planning)

`government.usgis_kentucky_trans_top1.get` · `GET /services/Star_Hill_Farm_Roads/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

Star Hill Farm Roads. This feature layer shows the centerlines in Kentucky, which are managed by county or city governments with KYTC oversight for maintenance, funding, and updates.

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
  "action": "government.usgis_kentucky_trans_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HUC (Kentucky Transportation Cabinet: Division of Planning)

`government.usgis_kentucky_trans_top2.get` · `GET /services/HUC/FeatureServer/0/query` · passed 3/3 live tests, ~93 ms

The intent of defining Hydrologic Units (HU) within the Watershed Boundary Dataset is to establish a base-line drainage boundary framework, accounting for all land and surface areas. Hydrologic units are intended to be used as a tool for water-resource management and planning activities particularly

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
  "action": "government.usgis_kentucky_trans_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Kentucky Transportation Cabinet: Di…

`government.usgis_kentucky_trans_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

Get rows from any data layer published by Kentucky Transportation Cabinet: Division of Planning

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Star_Hill_Farm_Roads"` |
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
  "action": "government.usgis_kentucky_trans_rows.get",
  "inputs": {
    "service": "Star_Hill_Farm_Roads",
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

