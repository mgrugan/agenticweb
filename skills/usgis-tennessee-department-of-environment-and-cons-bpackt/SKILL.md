# Tennessee Department of Environment and Conservation

Public records and map data published by Tennessee Department of Environment and Conservation in the United States: TN State Parks Boundaries, Tennessee Frame, NatchezTrace gdb.

- **Category:** government
- **Website:** https://services5.arcgis.com/bPacKTm9cauMXVfn/arcgis/rest/services
- **API:** https://services5.arcgis.com/bPacKTm9cauMXVfn/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Tennessee Department of Environment a…

`government.usgis_tennessee_depa_services.list` · `GET /services` · passed 3/3 live tests, ~1532 ms

List the map data services published by Tennessee Department of Environment and Conservation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_tennessee_depa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TN State Parks Boundaries (Tennessee Department of Environment and Conservation)

`government.usgis_tennessee_depa_top1.get` · `GET /services/TN_State_Parks_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

Polygon feature class representing the boundaries of Tennessee State Parks.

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
  "action": "government.usgis_tennessee_depa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Tennessee Department of Environment…

`government.usgis_tennessee_depa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

Get rows from any data layer published by Tennessee Department of Environment and Conservation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"TN_State_Parks_Boundaries"` |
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
  "action": "government.usgis_tennessee_depa_rows.get",
  "inputs": {
    "service": "TN_State_Parks_Boundaries",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/Tennessee_Frame/FeatureServer/0/query`: failed live test: site returned an error
- `/services/NatchezTrace_gdb/FeatureServer/0/query`: failed live test: site returned an error

