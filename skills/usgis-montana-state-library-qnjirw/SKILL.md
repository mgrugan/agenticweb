# Montana State Library

Public records and map data published by Montana State Library in the United States: COVID Cases Production View, Cadastral Application Support, Deprecated: CadNSDI Montana Public Land Survey System.

- **Category:** government
- **Website:** https://services.arcgis.com/qnjIrwR8z5Izc0ij/arcgis/rest/services
- **API:** https://services.arcgis.com/qnjIrwR8z5Izc0ij/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Montana State Library

`government.usgis_montana_state_services.list` · `GET /services` · passed 3/3 live tests, ~1362 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_montana_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### COVID Cases Production View (Montana State Library)

`government.usgis_montana_state_top1.get` · `GET /services/COVID_Cases_Production_View/FeatureServer/0/query` · passed 3/3 live tests, ~52 ms

Web service tabulating up-to-date data on COVID-19 cases in Montana counties. NO LONGER UPDATED AFTER 5/5/2023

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
  "action": "government.usgis_montana_state_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Cadastral Application Support (Montana State Library)

`government.usgis_montana_state_top2.get` · `GET /services/Cadastral_Application_Support/FeatureServer/0/query` · passed 3/3 live tests, ~33 ms

Features supporting the Cadastral Experience Builder Application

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
  "action": "government.usgis_montana_state_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Deprecated: CadNSDI Montana Public Land Survey System (Montana State Library)

`government.usgis_montana_state_top3.get` · `GET /services/CadNSDI_Montana_Public_Land_Survey_System/FeatureServer/0/query` · passed 3/3 live tests, ~42 ms

These data depict the Public Land Survey System (PLSS) for the state of Montana.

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
  "action": "government.usgis_montana_state_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Montana State Library

`government.usgis_montana_state_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~52 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"COVID_Cases_Production_View"` |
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
  "action": "government.usgis_montana_state_rows.get",
  "inputs": {
    "service": "COVID_Cases_Production_View",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

