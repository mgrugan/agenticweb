# OSE GIS

Public records and map data published by OSE GIS in the United States: RAC Layers 2024 4, NM House Districts, NM Senate Districts.

- **Category:** government
- **Website:** https://services6.arcgis.com/6gDz3aQl2Pya7uIo/arcgis/rest/services
- **API:** https://services6.arcgis.com/6gDz3aQl2Pya7uIo/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by OSE GIS

`government.usgis_ose_gis_6gdz3a_services.list` · `GET /services` · passed 3/3 live tests, ~133 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ose_gis_6gdz3a_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### RAC Layers 2024 4 (OSE GIS)

`government.usgis_ose_gis_6gdz3a_top1.get` · `GET /services/RAC_Layers_2024_4/FeatureServer/5/query` · passed 3/3 live tests, ~99 ms

RAC Layers 2024 4, published by OSE GIS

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
  "action": "government.usgis_ose_gis_6gdz3a_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NM House Districts (OSE GIS)

`government.usgis_ose_gis_6gdz3a_top2.get` · `GET /services/NM_House_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

New Mexico House Legislature Districts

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
  "action": "government.usgis_ose_gis_6gdz3a_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NM Senate Districts (OSE GIS)

`government.usgis_ose_gis_6gdz3a_top3.get` · `GET /services/NM_Senate_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

New Mexico Senate Legislature District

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
  "action": "government.usgis_ose_gis_6gdz3a_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by OSE GIS

`government.usgis_ose_gis_6gdz3a_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"RAC_Layers_2024_4"` |
| `layer` | yes | integer | `5` |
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
  "action": "government.usgis_ose_gis_6gdz3a_rows.get",
  "inputs": {
    "service": "RAC_Layers_2024_4",
    "layer": 5,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

