# Buckeye Trail Association

Public records and map data published by Buckeye Trail Association in the United States: parking web final, Buckeye Trail Sections.

- **Category:** government
- **Website:** https://services.arcgis.com/VV0wGgcoagcH1JO8/arcgis/rest/services
- **API:** https://services.arcgis.com/VV0wGgcoagcH1JO8/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Buckeye Trail Association

`government.usgis_buckeye_trail_services.list` · `GET /services` · passed 3/3 live tests, ~189 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_buckeye_trail_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parking web final (Buckeye Trail Association)

`government.usgis_buckeye_trail_top1.get` · `GET /services/parking_web_final/FeatureServer/0/query` · passed 3/3 live tests, ~172 ms

PArking and Trailheads along the Buckeye Trail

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
  "action": "government.usgis_buckeye_trail_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Buckeye Trail Association

`government.usgis_buckeye_trail_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~118 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"parking_web_final"` |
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
  "action": "government.usgis_buckeye_trail_rows.get",
  "inputs": {
    "service": "parking_web_final",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/retail_map_outline_bt/FeatureServer/0/query`: failed live test: site returned an error

