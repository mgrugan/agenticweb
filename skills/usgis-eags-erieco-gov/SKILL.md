# Town of Erie

Public records and map data published by Town of Erie in the United States: Town of Erie Green Space, Quarter Corner Monuments 2020.

- **Category:** government
- **Website:** https://eags.erieco.gov/arcgis/rest/services
- **API:** https://eags.erieco.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Erie

`government.usgis_eags_erieco_services.list` · `GET /services` · passed 3/3 live tests, ~65 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_eags_erieco_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Town of Erie Green Space (Town of Erie)

`government.usgis_eags_erieco_top1.get` · `GET /services/OpenData/MapServer/23/query` · passed 3/3 live tests, ~67 ms

Town of Erie, CO Green Space.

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
  "action": "government.usgis_eags_erieco_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Quarter Corner Monuments 2020 (Town of Erie)

`government.usgis_eags_erieco_top2.get` · `GET /services/OpenData/FeatureServer/1/query` · passed 3/3 live tests, ~65 ms

A 2020 inventory of quarter corner monument locations for the Town of Erie, Colorado. The layer supports survey reference, boundary interpretation, and municipal mapping workflows.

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
  "action": "government.usgis_eags_erieco_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Town of Erie

`government.usgis_eags_erieco_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~56 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"OpenData"` |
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
  "action": "government.usgis_eags_erieco_rows.get",
  "inputs": {
    "service": "OpenData",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://eags.erieco.gov.

