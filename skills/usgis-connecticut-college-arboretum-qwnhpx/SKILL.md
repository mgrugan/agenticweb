# Connecticut College Arboretum

Public records and map data published by Connecticut College Arboretum in the United States: Geodatabase Map WFL1, Mamacoke Geology Tour WFL1, Contours 10ft.

- **Category:** government
- **Website:** https://services7.arcgis.com/qwNHpxuS3aZU7Xmh/arcgis/rest/services
- **API:** https://services7.arcgis.com/qwNHpxuS3aZU7Xmh/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Connecticut College Arboretum

`government.usgis_connecticut_co_services.list` · `GET /services` · passed 3/3 live tests, ~647 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_connecticut_co_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Geodatabase Map WFL1 (Connecticut College Arboretum)

`government.usgis_connecticut_co_top1.get` · `GET /services/Geodatabase_Map_WFL1/FeatureServer/89/query` · passed 3/3 live tests, ~186 ms

Geodatabase Map WFL1, published by Connecticut College Arboretum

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
  "action": "government.usgis_connecticut_co_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Mamacoke Geology Tour WFL1 (Connecticut College Arboretum)

`government.usgis_connecticut_co_top2.get` · `GET /services/Mamacoke_Geology_Tour_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~86 ms

Mamacoke Geology Tour WFL1, published by Connecticut College Arboretum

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
  "action": "government.usgis_connecticut_co_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Connecticut College Arboretum

`government.usgis_connecticut_co_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~154 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Geodatabase_Map_WFL1"` |
| `layer` | yes | integer | `89` |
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
  "action": "government.usgis_connecticut_co_rows.get",
  "inputs": {
    "service": "Geodatabase_Map_WFL1",
    "layer": 89,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/Contours_10ft/FeatureServer/0/query`: failed live test: site returned an error

