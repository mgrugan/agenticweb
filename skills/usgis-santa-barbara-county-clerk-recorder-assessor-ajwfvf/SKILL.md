# Santa Barbara County Clerk-Recorder-Assessor Mapping Department

Public records and map data published by Santa Barbara County Clerk-Recorder-Assessor Mapping Department in the United States: Parcels, Route 3.

- **Category:** government
- **Website:** https://services2.arcgis.com/aJWfVFc3hKf5GLo2/arcgis/rest/services
- **API:** https://services2.arcgis.com/aJWfVFc3hKf5GLo2/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Santa Barbara County Clerk-Recorder-A…

`government.usgis_santa_barbara_services.list` · `GET /services` · passed 3/3 live tests, ~527 ms

List the map data services published by Santa Barbara County Clerk-Recorder-Assessor Mapping Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_santa_barbara_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels (Santa Barbara County Clerk-Recorder-Assessor Mapping Department)

`government.usgis_santa_barbara_top1.get` · `GET /services/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~100 ms

Parcels dated 1/22/24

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
  "action": "government.usgis_santa_barbara_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Route 3 (Santa Barbara County Clerk-Recorder-Assessor Mapping Department)

`government.usgis_santa_barbara_top2.get` · `GET /services/Route_3/FeatureServer/0/query` · passed 3/3 live tests, ~632 ms

Rt 3. Transit Center to Marian Hospital to PVH School, via E. Main, Suey Ln.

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
  "action": "government.usgis_santa_barbara_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Santa Barbara County Clerk-Recorder…

`government.usgis_santa_barbara_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

Get rows from any data layer published by Santa Barbara County Clerk-Recorder-Assessor Mapping Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels"` |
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
  "action": "government.usgis_santa_barbara_rows.get",
  "inputs": {
    "service": "Parcels",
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

