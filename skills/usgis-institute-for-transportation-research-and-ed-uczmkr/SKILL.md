# Institute for Transportation Research and Education

Public records and map data published by Institute for Transportation Research and Education in the United States: Pucs 4 17 23, NC Antibiotic Pollution Vulnerability Index WFL1, Cleveland County Food Map.

- **Category:** government
- **Website:** https://services1.arcgis.com/uCzmkROI93nvI5HX/arcgis/rest/services
- **API:** https://services1.arcgis.com/uCzmkROI93nvI5HX/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Institute for Transportation Research…

`government.usgis_institute_for_services.list` · `GET /services` · passed 3/3 live tests, ~1730 ms

List the map data services published by Institute for Transportation Research and Education

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_institute_for_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Pucs 4 17 23 (Institute for Transportation Research and Education)

`government.usgis_institute_for_top1.get` · `GET /services/Pucs_4_17_23/FeatureServer/0/query` · passed 3/3 live tests, ~136 ms

Potentially Underserved Communities in North Carolina 2011 - 2021 Census Tract 2013 - 2021 Block Group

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
  "action": "government.usgis_institute_for_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NC Antibiotic Pollution Vulnerability Index WFL1 (Institute for Transportatio…

`government.usgis_institute_for_top2.get` · `GET /services/NC_Antibiotic_Pollution_Vulnerability_Index_WFL1/FeatureServer/38/query` · passed 3/3 live tests, ~128 ms

We have developed an open-source, user-friendly web application that displays North Carolina Antibiotic Pollution Vulnerability and includes all metrics values, scores, and developed indices across the NC. This is the file for the map package used in the tool, this file can be downloaded and used on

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
  "action": "government.usgis_institute_for_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Cleveland County Food Map (Institute for Transportation Research and Education)

`government.usgis_institute_for_top3.get` · `GET /services/Cleveland_FoodMap_WFL1/FeatureServer/9/query` · passed 3/3 live tests, ~87 ms

Cleveland County Food Map, published by Institute for Transportation Research and Education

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
  "action": "government.usgis_institute_for_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Institute for Transportation Resear…

`government.usgis_institute_for_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~102 ms

Get rows from any data layer published by Institute for Transportation Research and Education

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Pucs_4_17_23"` |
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
  "action": "government.usgis_institute_for_rows.get",
  "inputs": {
    "service": "Pucs_4_17_23",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

