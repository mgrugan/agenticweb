# City of Kitchener - TIS - GeoSpatial Data and Analytics

Public records and map data published by City of Kitchener - TIS - GeoSpatial Data and Analytics in the United States: Municipal Boundary, BikeKitchenerFeatures, Building Permits.

- **Category:** government
- **Website:** https://services1.arcgis.com/qAo1OsXi67t7XgmS/arcgis/rest/services
- **API:** https://services1.arcgis.com/qAo1OsXi67t7XgmS/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Kitchener - TIS - GeoSpatial …

`government.usgis_city_of_kitche_services.list` · `GET /services` · passed 3/3 live tests, ~325 ms

List the map data services published by City of Kitchener - TIS - GeoSpatial Data and Analytics

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_kitche_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Municipal Boundary (City of Kitchener - TIS - GeoSpatial Data and Analytics)

`government.usgis_city_of_kitche_top1.get` · `GET /services/Municipal_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~140 ms

Regional Municipal Boundary (Update Frequency: Daily) Summary: Municipal Boundary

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
  "action": "government.usgis_city_of_kitche_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BikeKitchenerFeatures (City of Kitchener - TIS - GeoSpatial Data and Analytics)

`government.usgis_city_of_kitche_top2.get` · `GET /services/BikeKitchenerFeatures/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

Interactive Features for BikeKitchener map app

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
  "action": "government.usgis_city_of_kitche_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Building Permits (City of Kitchener - TIS - GeoSpatial Data and Analytics)

`government.usgis_city_of_kitche_top3.get` · `GET /services/Building_Permits/FeatureServer/0/query` · passed 3/3 live tests, ~63 ms

Building Permits (Update Frequency: Daily) Summary: Building permits issued by the City of Kitchener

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
  "action": "government.usgis_city_of_kitche_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Kitchener - TIS - GeoSpatia…

`government.usgis_city_of_kitche_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~58 ms

Get rows from any data layer published by City of Kitchener - TIS - GeoSpatial Data and Analytics

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Municipal_Boundary"` |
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
  "action": "government.usgis_city_of_kitche_rows.get",
  "inputs": {
    "service": "Municipal_Boundary",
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

