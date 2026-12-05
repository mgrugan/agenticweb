# Clemson Center for Geospatial Technologies (CCGT)

Public records and map data published by Clemson Center for Geospatial Technologies (CCGT) in the United States: Buildings CU 2016 2D, Parking Lots by Type CU 2016, Streets CU 2016.

- **Category:** government
- **Website:** https://services1.arcgis.com/x5wCko8UnSi4h0CB/arcgis/rest/services
- **API:** https://services1.arcgis.com/x5wCko8UnSi4h0CB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Buildings CU 2016 2D (Clemson Center for Geospatial Technologies (CCGT))

`government.usgis_clemson_center_top1.get` · `GET /services/Buildings_CU_2016_2D/FeatureServer/0/query` · passed 3/3 live tests, ~170 ms

This data layer represents the building footprints for Clemson University main campus with a drop-shadow.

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
  "action": "government.usgis_clemson_center_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parking Lots by Type CU 2016 (Clemson Center for Geospatial Technologies (CCGT))

`government.usgis_clemson_center_top2.get` · `GET /services/Parking_Lots_by_Type_CU_2016/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

This data layer represents the boundaries of parking areas, by type, on Clemson Univ. main campus.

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
  "action": "government.usgis_clemson_center_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Streets CU 2016 (Clemson Center for Geospatial Technologies (CCGT))

`government.usgis_clemson_center_top3.get` · `GET /services/Streets_CU_2016/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

This data layer represents the centerlines of paved streets, gravel roads, and rows of parking lots on Clemson University campus with labels.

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
  "action": "government.usgis_clemson_center_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Clemson Center for Geospatial Techn…

`government.usgis_clemson_center_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~124 ms

Get rows from any data layer published by Clemson Center for Geospatial Technologies (CCGT)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Buildings_CU_2016_2D"` |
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
  "action": "government.usgis_clemson_center_rows.get",
  "inputs": {
    "service": "Buildings_CU_2016_2D",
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

## Not used

- `/services`: failed live test: response exceeds 1000000 bytes

