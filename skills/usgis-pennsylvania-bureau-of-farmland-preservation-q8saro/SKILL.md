# Pennsylvania Bureau of Farmland Preservation

Public records and map data published by Pennsylvania Bureau of Farmland Preservation in the United States: San Antonio Layers, Commercial Street Mapping Layers, Caltrans Trash Web Map.

- **Category:** government
- **Website:** https://services1.arcgis.com/q8sarOko6mCDwiGm/arcgis/rest/services
- **API:** https://services1.arcgis.com/q8sarOko6mCDwiGm/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### San Antonio Layers (Pennsylvania Bureau of Farmland Preservation)

`government.usgis_pennsylvania_b_top1.get` · `GET /services/San_Antonio_Layers/FeatureServer/0/query` · passed 3/3 live tests, ~141 ms

San Antonio Layers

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
  "action": "government.usgis_pennsylvania_b_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Commercial Street Mapping Layers (Pennsylvania Bureau of Farmland Preservation)

`government.usgis_pennsylvania_b_top2.get` · `GET /services/Commercial_Street_Mapping_Layers/FeatureServer/9/query` · passed 3/3 live tests, ~94 ms

Commercial Street Detour layers in Pittsburgh, PA.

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
  "action": "government.usgis_pennsylvania_b_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Caltrans Trash Web Map (Pennsylvania Bureau of Farmland Preservation)

`government.usgis_pennsylvania_b_top3.get` · `GET /services/Caltrans_Trash_Web_Map/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

Caltrans Trash Web Map Update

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
  "action": "government.usgis_pennsylvania_b_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Pennsylvania Bureau of Farmland Pre…

`government.usgis_pennsylvania_b_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~100 ms

Get rows from any data layer published by Pennsylvania Bureau of Farmland Preservation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"San_Antonio_Layers"` |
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
  "action": "government.usgis_pennsylvania_b_rows.get",
  "inputs": {
    "service": "San_Antonio_Layers",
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

## Not used

- `/services`: failed live test: unstable response shape

