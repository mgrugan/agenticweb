# Kentucky Geological Survey

Public records and map data published by Kentucky Geological Survey in the United States: Kentucky County polygons, Class II Wells in Kentucky, KYCounties.

- **Category:** government
- **Website:** https://services.arcgis.com/9Dz5quHPmab2pMtb/arcgis/rest/services
- **API:** https://services.arcgis.com/9Dz5quHPmab2pMtb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Kentucky Geological Survey

`government.usgis_kentucky_geolo_services.list` · `GET /services` · passed 3/3 live tests, ~663 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_kentucky_geolo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Class II Wells in Kentucky (Kentucky Geological Survey)

`government.usgis_kentucky_geolo_top2.get` · `GET /services/Class_II_Wells_in_Kentucky/FeatureServer/0/query` · passed 3/3 live tests, ~234 ms

Class II Brine-Injection and Enhanced-Recovery Wells in Kentucky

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
  "action": "government.usgis_kentucky_geolo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### KYCounties (Kentucky Geological Survey)

`government.usgis_kentucky_geolo_top3.get` · `GET /services/KYCounties/FeatureServer/0/query` · passed 3/3 live tests, ~212 ms

Kentucky counties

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
  "action": "government.usgis_kentucky_geolo_top3.get",
  "inputs": {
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

- `/services/Kentucky_County_polygons/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

