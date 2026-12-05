# Santa Rosa County BOCC IT/GIS Department

Public records and map data published by Santa Rosa County BOCC IT/GIS Department in the United States: Streets, Structures, CountyBoundary.

- **Category:** government
- **Website:** https://services.arcgis.com/Eg4L1xEv2R3abuQd/arcgis/rest/services
- **API:** https://services.arcgis.com/Eg4L1xEv2R3abuQd/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Santa Rosa County BOCC IT/GIS Department

`government.usgis_santa_rosa_cou_services.list` · `GET /services` · passed 3/3 live tests, ~599 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_santa_rosa_cou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Streets (Santa Rosa County BOCC IT/GIS Department)

`government.usgis_santa_rosa_cou_top1.get` · `GET /services/StreetsOpenData/FeatureServer/0/query` · passed 3/3 live tests, ~100 ms

Streets in Santa Rosa County, layer created for Open Data updated September 28, 2026.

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
  "action": "government.usgis_santa_rosa_cou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Structures (Santa Rosa County BOCC IT/GIS Department)

`government.usgis_santa_rosa_cou_top2.get` · `GET /services/Structures/FeatureServer/327/query` · passed 3/3 live tests, ~133 ms

Identification of non - confidential structure locations within Santa Rosa County, FL. Current as of September 28, 2026.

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
  "action": "government.usgis_santa_rosa_cou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CountyBoundary (Santa Rosa County BOCC IT/GIS Department)

`government.usgis_santa_rosa_cou_top3.get` · `GET /services/CountyBoundary/FeatureServer/0/query` · passed 3/3 live tests, ~132 ms

evacuation zones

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
  "action": "government.usgis_santa_rosa_cou_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Santa Rosa County BOCC IT/GIS Depar…

`government.usgis_santa_rosa_cou_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~122 ms

Get rows from any data layer published by Santa Rosa County BOCC IT/GIS Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"StreetsOpenData"` |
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
  "action": "government.usgis_santa_rosa_cou_rows.get",
  "inputs": {
    "service": "StreetsOpenData",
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

