# Wisconsin Department of Public Instruction

Public records and map data published by Wisconsin Department of Public Instruction in the United States: Wisconsin Lake Organizations Layers- Copy, GCT Districts of Interest 03122019, Green Circle Trail Sections.

- **Category:** government
- **Website:** https://services1.arcgis.com/kkX9mRo34fTGAX96/arcgis/rest/services
- **API:** https://services1.arcgis.com/kkX9mRo34fTGAX96/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Wisconsin Department of Public Instru…

`government.usgis_wisconsin_depa_services.list` · `GET /services` · passed 3/3 live tests, ~391 ms

List the map data services published by Wisconsin Department of Public Instruction

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wisconsin_depa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Wisconsin Lake Organizations Layers- Copy (Wisconsin Department of Public Ins…

`government.usgis_wisconsin_depa_top1.get` · `GET /services/Wisconsin_Lake_Organizations_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~174 ms

A visual representation of Wisconsin's lake associations and districts by decade.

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
  "action": "government.usgis_wisconsin_depa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GCT Districts of Interest 03122019 (Wisconsin Department of Public Instruction)

`government.usgis_wisconsin_depa_top2.get` · `GET /services/GCT_Districts_of_Interest_03122019/FeatureServer/1/query` · passed 3/3 live tests, ~177 ms

This map service shows districts of interest near the Green Circle Trail in Portage County, Wisconsin. Publication date: March 12, 2019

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
  "action": "government.usgis_wisconsin_depa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Green Circle Trail Sections (Wisconsin Department of Public Instruction)

`government.usgis_wisconsin_depa_top3.get` · `GET /services/Green_Circle_Trail_Sections/FeatureServer/28/query` · passed 3/3 live tests, ~119 ms

This line feature represents the different sections of the Green Circle Trail in Stevens Point, Portage County, WI as a color overlay.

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
  "action": "government.usgis_wisconsin_depa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Wisconsin Department of Public Inst…

`government.usgis_wisconsin_depa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~290 ms

Get rows from any data layer published by Wisconsin Department of Public Instruction

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Wisconsin_Lake_Organizations_WFL1"` |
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
  "action": "government.usgis_wisconsin_depa_rows.get",
  "inputs": {
    "service": "Wisconsin_Lake_Organizations_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

