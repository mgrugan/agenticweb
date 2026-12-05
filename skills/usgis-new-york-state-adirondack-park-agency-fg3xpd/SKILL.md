# New York State Adirondack Park Agency

Public records and map data published by New York State Adirondack Park Agency in the United States: WCNY OES, GGFT transit, Parcels: WCNY Master View Layer.

- **Category:** government
- **Website:** https://services6.arcgis.com/Fg3XpDIUTR3JZZES/arcgis/rest/services
- **API:** https://services6.arcgis.com/Fg3XpDIUTR3JZZES/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by New York State Adirondack Park Agency

`government.usgis_new_york_state_services.list` · `GET /services` · passed 3/3 live tests, ~506 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_new_york_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WCNY OES (New York State Adirondack Park Agency)

`government.usgis_new_york_state_top1.get` · `GET /services/OES___Explorer_App___2_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~126 ms

Emergency Services Map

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
  "action": "government.usgis_new_york_state_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GGFT transit (New York State Adirondack Park Agency)

`government.usgis_new_york_state_top2.get` · `GET /services/GGFT_transit/FeatureServer/0/query` · passed 3/3 live tests, ~83 ms

GGFT transit routes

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
  "action": "government.usgis_new_york_state_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by New York State Adirondack Park Agency

`government.usgis_new_york_state_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~76 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"OES___Explorer_App___2_WFL1"` |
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
  "action": "government.usgis_new_york_state_rows.get",
  "inputs": {
    "service": "OES___Explorer_App___2_WFL1",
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

## Not used

- `/services/WCNY_Parcels_MASTER_new_view/FeatureServer/0/query`: failed live test: site returned an error

