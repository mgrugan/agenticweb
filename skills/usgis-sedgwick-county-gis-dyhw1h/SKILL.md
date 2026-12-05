# Sedgwick County GIS

Public records and map data published by Sedgwick County GIS in the United States: Mid Continental Rift WFL1, COVID 19 county level Kansas 0403 WFL1, Transit Route Coverage Study WFL1.

- **Category:** government
- **Website:** https://services5.arcgis.com/dyHW1hcbq5PZqr6w/arcgis/rest/services
- **API:** https://services5.arcgis.com/dyHW1hcbq5PZqr6w/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Sedgwick County GIS

`government.usgis_sedgwick_count_services.list` · `GET /services` · passed 3/3 live tests, ~339 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_sedgwick_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Mid Continental Rift WFL1 (Sedgwick County GIS)

`government.usgis_sedgwick_count_top1.get` · `GET /services/Mid_Continental_Rift_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~94 ms

The MCR is a 3000 km long U-shaped band of buried igneous and sedimentary rocks, and its western arm extends from near lake-Superior across Minnesota, Iowa, Nebraska, Kansas to Oklahoma.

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
  "action": "government.usgis_sedgwick_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### COVID 19 county level Kansas 0403 WFL1 (Sedgwick County GIS)

`government.usgis_sedgwick_count_top2.get` · `GET /services/COVID_19_county_level_Kansas_0403_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~799 ms

This map illustrates the COVID-19 confirmed case as of 04/03/2020 in the State of Kansas. Data is up to date from the Kansas Department of Health and Environment.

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
  "action": "government.usgis_sedgwick_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Transit Route Coverage Study WFL1 (Sedgwick County GIS)

`government.usgis_sedgwick_count_top3.get` · `GET /services/Transit_Route_Coverage_Study_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~113 ms

Studying existing and potential Transit routing options for connecting residents to their home and destinations. Map based on following points of understanding. 1) Map focuses on preliminary anticipated effects of distance on the ridership potential for Transit Service routes. 2) Transit Routes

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
  "action": "government.usgis_sedgwick_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Sedgwick County GIS

`government.usgis_sedgwick_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~54 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Mid_Continental_Rift_WFL1"` |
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
  "action": "government.usgis_sedgwick_count_rows.get",
  "inputs": {
    "service": "Mid_Continental_Rift_WFL1",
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

