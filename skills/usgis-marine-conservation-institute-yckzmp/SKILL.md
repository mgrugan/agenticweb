# Marine Conservation Institute

Public records and map data published by Marine Conservation Institute in the United States: High Seas Mapper Package, Hein Crust Nodule Areas Shapefiles.

- **Category:** government
- **Website:** https://services5.arcgis.com/YCKZmP6DZSq3o9Gi/arcgis/rest/services
- **API:** https://services5.arcgis.com/YCKZmP6DZSq3o9Gi/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Marine Conservation Institute

`government.usgis_marine_conserv_services.list` · `GET /services` · passed 3/3 live tests, ~448 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_marine_conserv_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### High Seas Mapper Package (Marine Conservation Institute)

`government.usgis_marine_conserv_top1.get` · `GET /services/Online_Mapper/FeatureServer/1/query` · passed 3/3 live tests, ~134 ms

High seas marine protection and features.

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
  "action": "government.usgis_marine_conserv_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Marine Conservation Institute

`government.usgis_marine_conserv_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Online_Mapper"` |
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
  "action": "government.usgis_marine_conserv_rows.get",
  "inputs": {
    "service": "Online_Mapper",
    "layer": 1,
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

- `/services/Hein_Crust_Nodule_Areas_Shapefiles/FeatureServer/0/query`: failed live test: site returned an error

