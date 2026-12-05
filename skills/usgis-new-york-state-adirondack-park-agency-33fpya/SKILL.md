# New York State Adirondack Park Agency

Public records and map data published by New York State Adirondack Park Agency in the United States: Highways Main, School Districts, Polling Places.

- **Category:** government
- **Website:** https://services3.arcgis.com/33FPYaVQYNa7sFJ5/arcgis/rest/services
- **API:** https://services3.arcgis.com/33FPYaVQYNa7sFJ5/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by New York State Adirondack Park Agency

`government.usgis_new_york_state_services.list` · `GET /services` · passed 3/3 live tests, ~333 ms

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

### School Districts (New York State Adirondack Park Agency)

`government.usgis_new_york_state_top2.get` · `GET /services/SCHOOLS2016/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

Clinton County School Districts 2025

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

### Polling Places (New York State Adirondack Park Agency)

`government.usgis_new_york_state_top3.get` · `GET /services/Polling_Places/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

Polling Places, published by New York State Adirondack Park Agency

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
  "action": "government.usgis_new_york_state_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/Highways_Main/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

