# City of New York

Public records and map data published by City of New York in the United States: 9 11 Photo Collection Map 0 6 WFL1, 911 Photo Map WFL1.

- **Category:** government
- **Website:** https://services5.arcgis.com/TXlBstKeKohAz32a/arcgis/rest/services
- **API:** https://services5.arcgis.com/TXlBstKeKohAz32a/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of New York

`government.usgis_city_of_new_yo_services.list` · `GET /services` · passed 3/3 live tests, ~140 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_new_yo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 9 11 Photo Collection Map 0 6 WFL1 (City of New York)

`government.usgis_city_of_new_yo_top1.get` · `GET /services/9_11_Photo_Collection_Map_0_6_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~82 ms

9 11 Photo Collection Map 0 6 WFL1, published by City of New York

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
  "action": "government.usgis_city_of_new_yo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 911 Photo Map WFL1 (City of New York)

`government.usgis_city_of_new_yo_top2.get` · `GET /services/911_Photo_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

Navigate a map displaying photographs and their corresponding locations in New York City, offering a new perspective on the events of the attacks that unfolded on September 11, 2001.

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
  "action": "government.usgis_city_of_new_yo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of New York

`government.usgis_city_of_new_yo_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"9_11_Photo_Collection_Map_0_6_WFL1"` |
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
  "action": "government.usgis_city_of_new_yo_rows.get",
  "inputs": {
    "service": "9_11_Photo_Collection_Map_0_6_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

