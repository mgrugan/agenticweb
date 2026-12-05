# San Joaquin County Department of Public Works

Public records and map data published by San Joaquin County Department of Public Works in the United States: Benchmarks, Parcels.

- **Category:** government
- **Website:** https://services2.arcgis.com/GQhSReJEO6f7tsvy/arcgis/rest/services
- **API:** https://services2.arcgis.com/GQhSReJEO6f7tsvy/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by San Joaquin County Department of Publ…

`government.usgis_san_joaquin_co_services.list` · `GET /services` · passed 3/3 live tests, ~1806 ms

List the map data services published by San Joaquin County Department of Public Works

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_san_joaquin_co_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Benchmarks (San Joaquin County Department of Public Works)

`government.usgis_san_joaquin_co_top1.get` · `GET /services/Benchmarks/FeatureServer/0/query` · passed 3/3 live tests, ~133 ms

Benchmark locations in San Joaquin County.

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
  "action": "government.usgis_san_joaquin_co_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels (San Joaquin County Department of Public Works)

`government.usgis_san_joaquin_co_top2.get` · `GET /services/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~72 ms

Parcels within San Joaquin County limits.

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
  "action": "government.usgis_san_joaquin_co_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by San Joaquin County Department of Pu…

`government.usgis_san_joaquin_co_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

Get rows from any data layer published by San Joaquin County Department of Public Works

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Benchmarks"` |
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
  "action": "government.usgis_san_joaquin_co_rows.get",
  "inputs": {
    "service": "Benchmarks",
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

