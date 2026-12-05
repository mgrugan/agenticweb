# Denver Regional Council of Governments (DRCOG)

Public records and map data published by Denver Regional Council of Governments (DRCOG) in the United States: Amache Map gdb, Streetcar Routes, HistoricalRouttMoffatBoundaries gdb.

- **Category:** government
- **Website:** https://services1.arcgis.com/44C95LOqZjbh8Row/arcgis/rest/services
- **API:** https://services1.arcgis.com/44C95LOqZjbh8Row/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Denver Regional Council of Government…

`government.usgis_denver_regiona_services.list` · `GET /services` · passed 3/3 live tests, ~1568 ms

List the map data services published by Denver Regional Council of Governments (DRCOG)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_denver_regiona_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Amache Map gdb (Denver Regional Council of Governments (DRCOG))

`government.usgis_denver_regiona_top1.get` · `GET /services/Amache_Map_gdb/FeatureServer/1/query` · passed 3/3 live tests, ~109 ms

Amache Internment Camp map and directory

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
  "action": "government.usgis_denver_regiona_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Streetcar Routes (Denver Regional Council of Governments (DRCOG))

`government.usgis_denver_regiona_top2.get` · `GET /services/Streetcar_Routes/FeatureServer/0/query` · passed 3/3 live tests, ~150 ms

A time enabled dataset of Denver's now defunct streetcar routes as they existed from 1871 through 1950.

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
  "action": "government.usgis_denver_regiona_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Denver Regional Council of Governme…

`government.usgis_denver_regiona_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~98 ms

Get rows from any data layer published by Denver Regional Council of Governments (DRCOG)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Amache_Map_gdb"` |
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
  "action": "government.usgis_denver_regiona_rows.get",
  "inputs": {
    "service": "Amache_Map_gdb",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/HistoricalRouttMoffatBoundaries_gdb/FeatureServer/0/query`: failed live test: site returned an error

