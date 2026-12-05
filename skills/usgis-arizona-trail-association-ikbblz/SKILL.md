# Arizona Trail Association

Public records and map data published by Arizona Trail Association in the United States: Arizona National Scenic Trail Feature Layers view, ATA Road Connections.

- **Category:** government
- **Website:** https://services3.arcgis.com/IKBBLZOXy58PXgpl/arcgis/rest/services
- **API:** https://services3.arcgis.com/IKBBLZOXy58PXgpl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Arizona Trail Association

`government.usgis_arizona_trail_services.list` · `GET /services` · passed 3/3 live tests, ~128 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arizona_trail_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Arizona National Scenic Trail Feature Layers view (Arizona Trail Association)

`government.usgis_arizona_trail_top1.get` · `GET /services/Arizona_National_Scenic_Trail_Feature_Layers_view/FeatureServer/0/query` · passed 3/3 live tests, ~708 ms

Arizona National Scenic Trail from Mexico north to Utah Border (Official, Authoritative)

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
  "action": "government.usgis_arizona_trail_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Arizona Trail Association

`government.usgis_arizona_trail_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Arizona_National_Scenic_Trail_Feature_Layers_view"` |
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
  "action": "government.usgis_arizona_trail_rows.get",
  "inputs": {
    "service": "Arizona_National_Scenic_Trail_Feature_Layers_view",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/ATA_Road_Connections/FeatureServer/0/query`: failed live test: site returned an error

