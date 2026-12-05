# USDA Forest Service

Public records and map data published by USDA Forest Service in the United States: K12 GMentors, GeoMentors 2018, NE Invasive Plants USDA 2021.

- **Category:** government
- **Website:** https://services2.arcgis.com/Xs9pZObah9zh3ahK/arcgis/rest/services
- **API:** https://services2.arcgis.com/Xs9pZObah9zh3ahK/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by USDA Forest Service

`government.usgis_usda_forest_se_services.list` · `GET /services` · passed 3/3 live tests, ~949 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_usda_forest_se_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### K12 GMentors (USDA Forest Service)

`government.usgis_usda_forest_se_top1.get` · `GET /services/K12_GMentors/FeatureServer/0/query` · passed 3/3 live tests, ~750 ms

Nebraska GeoMentors Geocoded Locations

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
  "action": "government.usgis_usda_forest_se_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GeoMentors 2018 (USDA Forest Service)

`government.usgis_usda_forest_se_top2.get` · `GET /services/GeoMentors_2018/FeatureServer/0/query` · passed 3/3 live tests, ~165 ms

Nebraska GeoMentors 2018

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
  "action": "government.usgis_usda_forest_se_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by USDA Forest Service

`government.usgis_usda_forest_se_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~42 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"K12_GMentors"` |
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
  "action": "government.usgis_usda_forest_se_rows.get",
  "inputs": {
    "service": "K12_GMentors",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/NE_Invasive_Plants_USDA_2021/FeatureServer/0/query`: failed live test: site returned an error

