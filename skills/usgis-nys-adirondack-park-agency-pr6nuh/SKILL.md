# NYS Adirondack Park Agency

Public records and map data published by NYS Adirondack Park Agency in the United States: Livingston Parcels, NYS District Resource HUC Tool WFL1, NYS HUC12 Coordinate Map WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/pr6NuHKvKjlxrHUE/arcgis/rest/services
- **API:** https://services1.arcgis.com/pr6NuHKvKjlxrHUE/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYS Adirondack Park Agency

`government.usgis_nys_adirondack_services.list` · `GET /services` · passed 3/3 live tests, ~200 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nys_adirondack_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Livingston Parcels (NYS Adirondack Park Agency)

`government.usgis_nys_adirondack_top1.get` · `GET /services/Livingston_Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~100 ms

Livingston County Farmland Classification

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
  "action": "government.usgis_nys_adirondack_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NYS District Resource HUC Tool WFL1 (NYS Adirondack Park Agency)

`government.usgis_nys_adirondack_top2.get` · `GET /services/NYS_District_Resource_HUC_Tool_WFL1/FeatureServer/8/query` · passed 3/3 live tests, ~572 ms

NYS SWCD Mapping Tool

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
  "action": "government.usgis_nys_adirondack_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NYS HUC12 Coordinate Map WFL1 (NYS Adirondack Park Agency)

`government.usgis_nys_adirondack_top3.get` · `GET /services/NYS_HUC12_Coordinate_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~825 ms

NYS HUC12 Coordinate Map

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
  "action": "government.usgis_nys_adirondack_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NYS Adirondack Park Agency

`government.usgis_nys_adirondack_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~102 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Livingston_Parcels"` |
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
  "action": "government.usgis_nys_adirondack_rows.get",
  "inputs": {
    "service": "Livingston_Parcels",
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

