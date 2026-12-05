# Pennsylvania Fish and Boat Commission

Public records and map data published by Pennsylvania Fish and Boat Commission in the United States: Turtle Creek Connector Sections, Sojourns 2024 WFL1, Sojourns 2026 WFL1.

- **Category:** government
- **Website:** https://services8.arcgis.com/AiZpKcMSkG4d0MIA/arcgis/rest/services
- **API:** https://services8.arcgis.com/AiZpKcMSkG4d0MIA/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Pennsylvania Fish and Boat Commission

`government.usgis_pennsylvania_f_services.list` · `GET /services` · passed 3/3 live tests, ~384 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_pennsylvania_f_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Turtle Creek Connector Sections (Pennsylvania Fish and Boat Commission)

`government.usgis_pennsylvania_f_top1.get` · `GET /services/Turtle_Creek_Connector_Sections/FeatureServer/0/query` · passed 3/3 live tests, ~169 ms

Alignment_By_Section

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
  "action": "government.usgis_pennsylvania_f_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sojourns 2024 WFL1 (Pennsylvania Fish and Boat Commission)

`government.usgis_pennsylvania_f_top2.get` · `GET /services/Sojourns_2024_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

Sojourns 2024 WFL1, published by Pennsylvania Fish and Boat Commission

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
  "action": "government.usgis_pennsylvania_f_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sojourns 2026 WFL1 (Pennsylvania Fish and Boat Commission)

`government.usgis_pennsylvania_f_top3.get` · `GET /services/Sojourns_2026_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

Sojourns 2026 WFL1, published by Pennsylvania Fish and Boat Commission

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
  "action": "government.usgis_pennsylvania_f_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Pennsylvania Fish and Boat Commission

`government.usgis_pennsylvania_f_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~134 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Turtle_Creek_Connector_Sections"` |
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
  "action": "government.usgis_pennsylvania_f_rows.get",
  "inputs": {
    "service": "Turtle_Creek_Connector_Sections",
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

