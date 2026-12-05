# Connecticut Department of Energy & Environmental Protection

Public records and map data published by Connecticut Department of Energy & Environmental Protection in the United States: CT Haddam Adv Viewer Layers, CT Wilton Adv Viewer Layers, CT Woodbridge Adv Viewer Layers.

- **Category:** government
- **Website:** https://services1.arcgis.com/j6iFLXhyiD3XTMyD/arcgis/rest/services
- **API:** https://services1.arcgis.com/j6iFLXhyiD3XTMyD/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Connecticut Department of Energy & En…

`government.usgis_connecticut_de_services.list` · `GET /services` · passed 3/3 live tests, ~189 ms

List the map data services published by Connecticut Department of Energy & Environmental Protection

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_connecticut_de_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CT Haddam Adv Viewer Layers (Connecticut Department of Energy & Environmental…

`government.usgis_connecticut_de_top1.get` · `GET /services/CT_Haddam_Adv_Viewer_Layers/FeatureServer/30/query` · passed 3/3 live tests, ~116 ms

CT_Haddam_Adv_Viewer_Layers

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
  "action": "government.usgis_connecticut_de_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CT Wilton Adv Viewer Layers (Connecticut Department of Energy & Environmental…

`government.usgis_connecticut_de_top2.get` · `GET /services/CT_Wilton_Adv_Viewer_Layers/FeatureServer/24/query` · passed 3/3 live tests, ~146 ms

CT_Wilton_Adv_Viewer_Layers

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
  "action": "government.usgis_connecticut_de_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CT Woodbridge Adv Viewer Layers (Connecticut Department of Energy & Environme…

`government.usgis_connecticut_de_top3.get` · `GET /services/CT_Woodbridge_Adv_Viewer_Layers/FeatureServer/12/query` · passed 3/3 live tests, ~113 ms

CT_Woodbridge_Adv_Viewer_Layers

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
  "action": "government.usgis_connecticut_de_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Connecticut Department of Energy & …

`government.usgis_connecticut_de_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~83 ms

Get rows from any data layer published by Connecticut Department of Energy & Environmental Protection

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CT_Haddam_Adv_Viewer_Layers"` |
| `layer` | yes | integer | `30` |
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
  "action": "government.usgis_connecticut_de_rows.get",
  "inputs": {
    "service": "CT_Haddam_Adv_Viewer_Layers",
    "layer": 30,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

