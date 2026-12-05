# St. Louis County GIS Service Center

Public records and map data published by St. Louis County GIS Service Center in the United States: St Louis County Boundary, lookup view polling places 2024 11, St Louis County Jurisdictions v3 WFL1 View.

- **Category:** government
- **Website:** https://services6.arcgis.com/wkbq75VVf2MvUvs7/arcgis/rest/services
- **API:** https://services6.arcgis.com/wkbq75VVf2MvUvs7/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by St. Louis County GIS Service Center

`government.usgis_st_louis_count_services.list` · `GET /services` · passed 3/3 live tests, ~738 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_st_louis_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### St Louis County Boundary (St. Louis County GIS Service Center)

`government.usgis_st_louis_count_top1.get` · `GET /services/St_Louis_County_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~122 ms

St. Louis County Boundary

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
  "action": "government.usgis_st_louis_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Lookup view polling places 2024 11 (St. Louis County GIS Service Center)

`government.usgis_st_louis_count_top2.get` · `GET /services/lookup_view_polling_places_2024_11/FeatureServer/0/query` · passed 3/3 live tests, ~153 ms

Pollling Places for November 5, 2024 General Election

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
  "action": "government.usgis_st_louis_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### St Louis County Jurisdictions v3 WFL1 View (St. Louis County GIS Service Center)

`government.usgis_st_louis_count_top3.get` · `GET /services/St_Louis_County_Jurisdictions_v3_WFL1_View_view/FeatureServer/9/query` · passed 3/3 live tests, ~730 ms

All political boundaries within St. Louis County.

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
  "action": "government.usgis_st_louis_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by St. Louis County GIS Service Center

`government.usgis_st_louis_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~43 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"St_Louis_County_Boundary"` |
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
  "action": "government.usgis_st_louis_count_rows.get",
  "inputs": {
    "service": "St_Louis_County_Boundary",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

