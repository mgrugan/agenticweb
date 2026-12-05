# St. Louis County GIS Service Center

Public records and map data published by St. Louis County GIS Service Center in the United States: STL CrimeStats Map WFL1, streetlights 1967, Join Features to Ohio Counties.

- **Category:** government
- **Website:** https://services5.arcgis.com/2bPTjr1FZZnRyO2d/arcgis/rest/services
- **API:** https://services5.arcgis.com/2bPTjr1FZZnRyO2d/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by St. Louis County GIS Service Center

`government.usgis_st_louis_count_services.list` · `GET /services` · passed 3/3 live tests, ~3203 ms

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

### STL CrimeStats Map WFL1 (St. Louis County GIS Service Center)

`government.usgis_st_louis_count_top1.get` · `GET /services/STL_CrimeStats_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

STL CrimeStats Map WFL1, published by St. Louis County GIS Service Center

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

### Streetlights 1967 (St. Louis County GIS Service Center)

`government.usgis_st_louis_count_top2.get` · `GET /services/streetlights_1967/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

streetlights 1967, published by St. Louis County GIS Service Center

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

### Get rows from any data layer published by St. Louis County GIS Service Center

`government.usgis_st_louis_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~39 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"STL_CrimeStats_Map_WFL1"` |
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
    "service": "STL_CrimeStats_Map_WFL1",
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

## Not used

- `/services/Join_Features_to_Ohio_Counties/FeatureServer/0/query`: failed live test: site returned an error

