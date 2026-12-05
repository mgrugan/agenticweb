# MN Department of Education

Public records and map data published by MN Department of Education in the United States: Minnesota School District Boundaries (View Layer v1), Minnesota Public and Charter Elementary, Middle, and Secondary Schools (View Layer v1), Minnesota School….

- **Category:** government
- **Website:** https://services.arcgis.com/GXwOsvnLQI6EDOp7/arcgis/rest/services
- **API:** https://services.arcgis.com/GXwOsvnLQI6EDOp7/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by MN Department of Education

`government.usgis_mn_department_services.list` · `GET /services` · passed 3/3 live tests, ~165 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mn_department_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Minnesota School District Boundaries (View Layer v1) (MN Department of Educat…

`government.usgis_mn_department_top1.get` · `GET /services/Minnesota_School_District_Boundaries_Current_Year_View/FeatureServer/0/query` · passed 3/3 live tests, ~124 ms

THIS SERVICE IS NOW DEPRECATED; PLEASE UPDATE YOUR APPLICATIONS. Version 1 of the "Current Year" view layer for Minnesota School District Boundaries. This service was created for applications to "set and forget" to the most currently available school district boundaries. The source layer was swapped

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
  "action": "government.usgis_mn_department_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Minnesota Public and Charter Elementary, Middle, and Secondary Schools (View …

`government.usgis_mn_department_top2.get` · `GET /services/Minnesota_School_Program_Locations_Current_Year_View/FeatureServer/0/query` · passed 3/3 live tests, ~148 ms

THIS VIEW IS NOW DEPRECATED. PLEASE UPDATE YOUR APPLICATIONS. Version 1 of the "Current Year" view layer for Minnesota public schools. Contained the point locations of every public or charter elementary, middle, and secondary school in the state of Minnesota that was reported to the Minnesota Depart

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
  "action": "government.usgis_mn_department_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Minnesota School District Boundaries (Current Year View) (MN Department of Ed…

`government.usgis_mn_department_top3.get` · `GET /services/Minnesota_School_District_Boundaries_Current_View/FeatureServer/0/query` · passed 3/3 live tests, ~137 ms

This view layer is a current year view layer of the school district boundaries in Minnesota. It will typically be updated to point to the newest school year between November and December. The source data represents a statewide compilation of the boundaries of all independent, common, and special sch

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
  "action": "government.usgis_mn_department_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by MN Department of Education

`government.usgis_mn_department_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~80 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Minnesota_School_District_Boundaries_Current_Year_View"` |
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
  "action": "government.usgis_mn_department_rows.get",
  "inputs": {
    "service": "Minnesota_School_District_Boundaries_Current_Year_View",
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

