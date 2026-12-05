# This dataset is maintained by the City of Oklahoma City.

Public records and map data published by This dataset is maintained by the City of Oklahoma City. in the United States: OKC Trails WebApp Layers, Planned OKC Trails, OKC Streets.

- **Category:** government
- **Website:** https://services5.arcgis.com/2mOVdIcRtNH2JsSF/arcgis/rest/services
- **API:** https://services5.arcgis.com/2mOVdIcRtNH2JsSF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by This dataset is maintained by the Cit…

`government.usgis_this_dataset_i_services.list` · `GET /services` · passed 3/3 live tests, ~817 ms

List the map data services published by This dataset is maintained by the City of Oklahoma City.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_this_dataset_i_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### OKC Trails WebApp Layers (This dataset is maintained by the City of Oklahoma …

`government.usgis_this_dataset_i_top1.get` · `GET /services/OKCTrails_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~139 ms

map for OKCTrail website & WebApp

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
  "action": "government.usgis_this_dataset_i_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Planned OKC Trails (This dataset is maintained by the City of Oklahoma City.)

`government.usgis_this_dataset_i_top2.get` · `GET /services/Planned_OKC_Trails/FeatureServer/1/query` · passed 3/3 live tests, ~82 ms

OKC Trails that are still under construction, planned, or proposed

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
  "action": "government.usgis_this_dataset_i_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OKC Streets (This dataset is maintained by the City of Oklahoma City.)

`government.usgis_this_dataset_i_top3.get` · `GET /services/OKC_Streets/FeatureServer/2/query` · passed 3/3 live tests, ~168 ms

City of Oklahoma City streets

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
  "action": "government.usgis_this_dataset_i_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by This dataset is maintained by the C…

`government.usgis_this_dataset_i_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~62 ms

Get rows from any data layer published by This dataset is maintained by the City of Oklahoma City.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"OKCTrails_WFL1"` |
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
  "action": "government.usgis_this_dataset_i_rows.get",
  "inputs": {
    "service": "OKCTrails_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

