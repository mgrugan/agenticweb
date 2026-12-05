# Michigan Department of Natural Resources

Public records and map data published by Michigan Department of Natural Resources in the United States: Michigan State House Districts (v17a), Michigan State Senate Districts (v17a), Michigan U.S. Congressional Districts (v17a).

- **Category:** government
- **Website:** https://services3.arcgis.com/dxRQUfTDNtfqZ301/arcgis/rest/services
- **API:** https://services3.arcgis.com/dxRQUfTDNtfqZ301/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Michigan Department of Natural Resources

`government.usgis_michigan_depar_services.list` · `GET /services` · passed 3/3 live tests, ~564 ms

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

### Michigan State House Districts (v17a) (Michigan Department of Natural Resources)

`government.usgis_michigan_depar_top1.get` · `GET /services/MI_State_House_Districts_2011/FeatureServer/17/query` · passed 3/3 live tests, ~77 ms

Michigan State House Districts (v17a), published by Michigan Department of Natural Resources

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

### Michigan State Senate Districts (v17a) (Michigan Department of Natural Resour…

`government.usgis_michigan_depar_top2.get` · `GET /services/MI_State_Senate_Districts_2011/FeatureServer/16/query` · passed 3/3 live tests, ~227 ms

Michigan State Senate Districts (v17a), published by Michigan Department of Natural Resources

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

### Michigan U.S. Congressional Districts (v17a) (Michigan Department of Natural …

`government.usgis_michigan_depar_top3.get` · `GET /services/US_Congressional_Districts_2011/FeatureServer/15/query` · passed 3/3 live tests, ~124 ms

Michigan U.S. Congressional Districts (v17a), published by Michigan Department of Natural Resources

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

`government.usgis_michigan_depar_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~45 ms

Get rows from any data layer published by Michigan Department of Natural Resources

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MI_State_House_Districts_2011"` |
| `layer` | yes | integer | `17` |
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
    "service": "MI_State_House_Districts_2011",
    "layer": 17,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

