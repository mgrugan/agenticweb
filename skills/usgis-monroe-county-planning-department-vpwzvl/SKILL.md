# Monroe County Planning Department

Public records and map data published by Monroe County Planning Department in the United States: Monroe, Michigan Quarries, Monroe County Roads.

- **Category:** government
- **Website:** https://services4.arcgis.com/vpwzvLe2iJ2obstf/arcgis/rest/services
- **API:** https://services4.arcgis.com/vpwzvLe2iJ2obstf/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Monroe County Planning Department

`government.usgis_monroe_county_services.list` · `GET /services` · passed 3/3 live tests, ~184 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_monroe_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Monroe, Michigan Quarries (Monroe County Planning Department)

`government.usgis_monroe_county_top1.get` · `GET /services/Just_Quarries/FeatureServer/0/query` · passed 3/3 live tests, ~140 ms

A map of the major quarries located in Monroe County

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
  "action": "government.usgis_monroe_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Monroe County Roads (Monroe County Planning Department)

`government.usgis_monroe_county_top2.get` · `GET /services/Monroe_County_Roads/FeatureServer/0/query` · passed 3/3 live tests, ~193 ms

Road Centerlines, Monroe County, Michigan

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
  "action": "government.usgis_monroe_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Monroe County Planning Department

`government.usgis_monroe_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Just_Quarries"` |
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
  "action": "government.usgis_monroe_county_rows.get",
  "inputs": {
    "service": "Just_Quarries",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services4.arcgis.com.

