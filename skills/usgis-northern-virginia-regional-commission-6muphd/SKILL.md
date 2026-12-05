# Northern Virginia Regional Commission

Public records and map data published by Northern Virginia Regional Commission in the United States: Virginia Watersheds, County Boundaries Northern Virginia, Potomac Heritage National Scenic Trail of Northern Virginia.

- **Category:** government
- **Website:** https://services5.arcgis.com/6MUPhDX27Ne3DNOw/arcgis/rest/services
- **API:** https://services5.arcgis.com/6MUPhDX27Ne3DNOw/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Northern Virginia Regional Commission

`government.usgis_northern_virgi_services.list` · `GET /services` · passed 3/3 live tests, ~242 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_northern_virgi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Virginia Watersheds (Northern Virginia Regional Commission)

`government.usgis_northern_virgi_top1.get` · `GET /services/Virginia_Watershed_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

The map polygon layers show watershed boundaries in Virginia at a variety of scales.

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
  "action": "government.usgis_northern_virgi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### County Boundaries Northern Virginia (Northern Virginia Regional Commission)

`government.usgis_northern_virgi_top2.get` · `GET /services/County_Boundaries_Northern_Virginia/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

Boundary layer of counties/cities in Northern Virginia.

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
  "action": "government.usgis_northern_virgi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Potomac Heritage National Scenic Trail of Northern Virginia (Northern Virgini…

`government.usgis_northern_virgi_top3.get` · `GET /services/PHNST_Northern_Virginia_WFL1/FeatureServer/30/query` · passed 3/3 live tests, ~103 ms

Potomac Heritage National Scenic Trail - Northern Virginia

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
  "action": "government.usgis_northern_virgi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Northern Virginia Regional Commission

`government.usgis_northern_virgi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Virginia_Watershed_Map_WFL1"` |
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
  "action": "government.usgis_northern_virgi_rows.get",
  "inputs": {
    "service": "Virginia_Watershed_Map_WFL1",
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

