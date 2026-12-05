# Idaho Department of Parks and Recreation

Public records and map data published by Idaho Department of Parks and Recreation in the United States: Idaho Recreation Trails, Idaho State Boundary Mask, Idaho County Herd Districts.

- **Category:** government
- **Website:** https://services1.arcgis.com/CNPdEkvnGl65jCX8/arcgis/rest/services
- **API:** https://services1.arcgis.com/CNPdEkvnGl65jCX8/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Idaho Department of Parks and Recreation

`government.usgis_idaho_departme_services.list` · `GET /services` · passed 3/3 live tests, ~1570 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_idaho_departme_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Idaho Recreation Trails (Idaho Department of Parks and Recreation)

`government.usgis_idaho_departme_top1.get` · `GET /services/Idaho_Recreation_Trails/FeatureServer/127/query` · passed 3/3 live tests, ~111 ms

Geographic data service underlying Idaho Trails Experience web app, & consumable REST endpoint service. Comprehensive, unified presentation of geodata for trail opportunities throughout the State of Idaho irrespective of land manager jurisdiction and authoritative data source. Core layer of this Fea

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
  "action": "government.usgis_idaho_departme_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Idaho State Boundary Mask (Idaho Department of Parks and Recreation)

`government.usgis_idaho_departme_top2.get` · `GET /services/Idaho_State_Boundary_Mask/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

A mask covering all of the United States except for the State of Idaho following the State Boundaries provided by the US. Census Bureau. This layer is made available for cartographic purposes. By adding this layer on top of the map it helps the user focus on the information displayed inside Idaho.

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
  "action": "government.usgis_idaho_departme_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Idaho County Herd Districts (Idaho Department of Parks and Recreation)

`government.usgis_idaho_departme_top3.get` · `GET /services/Idaho_County_Herd_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~202 ms

Idaho counties Herd Districts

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
  "action": "government.usgis_idaho_departme_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Idaho Department of Parks and Recre…

`government.usgis_idaho_departme_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~156 ms

Get rows from any data layer published by Idaho Department of Parks and Recreation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Idaho_Recreation_Trails"` |
| `layer` | yes | integer | `127` |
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
  "action": "government.usgis_idaho_departme_rows.get",
  "inputs": {
    "service": "Idaho_Recreation_Trails",
    "layer": 127,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

