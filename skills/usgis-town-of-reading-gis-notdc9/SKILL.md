# Town of Reading GIS

Public records and map data published by Town of Reading GIS in the United States: Town Boundaries, Reading Town Boundary solid.

- **Category:** government
- **Website:** https://services2.arcgis.com/nOtdc9zO41L2RxCc/arcgis/rest/services
- **API:** https://services2.arcgis.com/nOtdc9zO41L2RxCc/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Reading GIS

`government.usgis_town_of_readin_services.list` · `GET /services` · passed 3/3 live tests, ~245 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_town_of_readin_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Town Boundaries (Town of Reading GIS)

`government.usgis_town_of_readin_top1.get` · `GET /services/Town_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~129 ms

Town Boundaries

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
  "action": "government.usgis_town_of_readin_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Reading Town Boundary solid (Town of Reading GIS)

`government.usgis_town_of_readin_top2.get` · `GET /services/Reading_Town_Boundary_solid/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

Reading town boundary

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
  "action": "government.usgis_town_of_readin_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Town of Reading GIS

`government.usgis_town_of_readin_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~29 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Town_Boundaries"` |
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
  "action": "government.usgis_town_of_readin_rows.get",
  "inputs": {
    "service": "Town_Boundaries",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

