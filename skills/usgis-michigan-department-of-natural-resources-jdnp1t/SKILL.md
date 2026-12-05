# Michigan Department of Natural Resources

Public records and map data published by Michigan Department of Natural Resources in the United States: Master Angler Data, Michigan DNR Roads, SU fieldworkv4 deletable.

- **Category:** government
- **Website:** https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services
- **API:** https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Michigan Department of Natural Resources

`government.usgis_michigan_depar_services.list` · `GET /services` · passed 3/3 live tests, ~394 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_michigan_depar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Master Angler Data (Michigan Department of Natural Resources)

`government.usgis_michigan_depar_top1.get` · `GET /services/Master_Angler_20220328/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

Master Angler information for use in online master angler web viewer. Updated 03/05/2026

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
  "action": "government.usgis_michigan_depar_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Michigan DNR Roads (Michigan Department of Natural Resources)

`government.usgis_michigan_depar_top2.get` · `GET /services/DNR_ROADS/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

The mapping and inventory process is an ongoing effort, with reviews being completed on the ground by DNR staff as well as an in-depth review of public comments.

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
  "action": "government.usgis_michigan_depar_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SU fieldworkv4 deletable (Michigan Department of Natural Resources)

`government.usgis_michigan_depar_top3.get` · `GET /services/SU_fieldworkv4_deletable/FeatureServer/0/query` · passed 3/3 live tests, ~189 ms

Stewardship Unit field map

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
  "action": "government.usgis_michigan_depar_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Michigan Department of Natural Reso…

`government.usgis_michigan_depar_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~324 ms

Get rows from any data layer published by Michigan Department of Natural Resources

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Master_Angler_20220328"` |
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
  "action": "government.usgis_michigan_depar_rows.get",
  "inputs": {
    "service": "Master_Angler_20220328",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

