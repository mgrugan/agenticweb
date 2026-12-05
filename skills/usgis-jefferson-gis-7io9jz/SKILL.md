# Jefferson GIS

Public records and map data published by Jefferson GIS in the United States: Roads - View, Join - Building Footprints - View, Railroad - View.

- **Category:** government
- **Website:** https://services.arcgis.com/7iO9jzKTrQqVrA3p/arcgis/rest/services
- **API:** https://services.arcgis.com/7iO9jzKTrQqVrA3p/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Jefferson GIS

`government.usgis_jefferson_gis_services.list` · `GET /services` · passed 3/3 live tests, ~219 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_jefferson_gis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Roads - View (Jefferson GIS)

`government.usgis_jefferson_gis_top1.get` · `GET /services/Roads_-_View/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

Authoritative road centerline network for Jefferson County, Idaho, supporting addressing, emergency response, transportation mapping, jurisdictional reference, and other public and private GIS applications.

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
  "action": "government.usgis_jefferson_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Join - Building Footprints - View (Jefferson GIS)

`government.usgis_jefferson_gis_top2.get` · `GET /services/Join_Features_to_Building_Footprints_-_View/FeatureServer/0/query` · passed 3/3 live tests, ~142 ms

Building footprint polygons representing the approximate location and shape of structures within Jefferson County, Idaho.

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
  "action": "government.usgis_jefferson_gis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Railroad - View (Jefferson GIS)

`government.usgis_jefferson_gis_top3.get` · `GET /services/Railroad_-_View/FeatureServer/0/query` · passed 3/3 live tests, ~603 ms

Railroads of Jefferson County Idaho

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
  "action": "government.usgis_jefferson_gis_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Jefferson GIS

`government.usgis_jefferson_gis_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~72 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Roads_-_View"` |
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
  "action": "government.usgis_jefferson_gis_rows.get",
  "inputs": {
    "service": "Roads_-_View",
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

