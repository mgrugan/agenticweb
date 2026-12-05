# McCandless Township Sanitary Authority

Public records and map data published by McCandless Township Sanitary Authority in the United States: Coverage Areas, Public force main, Public gravity main.

- **Category:** government
- **Website:** https://services7.arcgis.com/4bmWQuRPclVb1wMz/arcgis/rest/services
- **API:** https://services7.arcgis.com/4bmWQuRPclVb1wMz/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by McCandless Township Sanitary Authority

`government.usgis_mccandless_tow_services.list` · `GET /services` · passed 3/3 live tests, ~170 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mccandless_tow_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Coverage Areas (McCandless Township Sanitary Authority)

`government.usgis_mccandless_tow_top1.get` · `GET /services/CoverageAreas/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

MTSA Coverage Areas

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
  "action": "government.usgis_mccandless_tow_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public force main (McCandless Township Sanitary Authority)

`government.usgis_mccandless_tow_top2.get` · `GET /services/Public_force_main/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

Pressurized Force Main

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
  "action": "government.usgis_mccandless_tow_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public gravity main (McCandless Township Sanitary Authority)

`government.usgis_mccandless_tow_top3.get` · `GET /services/Public_gravity_main/FeatureServer/0/query` · passed 3/3 live tests, ~129 ms

Gravity Pipe Line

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
  "action": "government.usgis_mccandless_tow_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by McCandless Township Sanitary Authority

`government.usgis_mccandless_tow_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~41 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CoverageAreas"` |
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
  "action": "government.usgis_mccandless_tow_rows.get",
  "inputs": {
    "service": "CoverageAreas",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

