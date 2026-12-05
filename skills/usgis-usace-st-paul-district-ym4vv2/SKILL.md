# USACE St. Paul District

Public records and map data published by USACE St. Paul District in the United States: RefBoundaryWatershedHUC4 MVP Modify for ROC, Marinas and Boat Ramps for Mississippi River Master Plan, Other Map Labels for Mississippi River Master Plan.

- **Category:** government
- **Website:** https://services6.arcgis.com/ym4vv2kwBujSjhwm/arcgis/rest/services
- **API:** https://services6.arcgis.com/ym4vv2kwBujSjhwm/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### RefBoundaryWatershedHUC4 MVP Modify for ROC (USACE St. Paul District)

`government.usgis_usace_st_paul_top1.get` · `GET /services/RefBoundaryWatershedHUC4_MVP_Modify_for_ROC/FeatureServer/0/query` · passed 3/3 live tests, ~82 ms

HUC 4 Watershed Basins that intersect MVP Civil Works Boundary. Basins in the Mississippi Mainstem have been dissolved into one feature.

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
  "action": "government.usgis_usace_st_paul_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Marinas and Boat Ramps for Mississippi River Master Plan (USACE St. Paul Dist…

`government.usgis_usace_st_paul_top2.get` · `GET /services/Marinas_and_Boat_Ramps_for_Mississippi_River_Master_Plan/FeatureServer/0/query` · passed 3/3 live tests, ~689 ms

Marina and boat ramp locations provided as a reference for the Mississippi River Master Plan web map application. This data is a snap shot as of 2021. Use other authoritative Boat Ramps and Marinas if you are looking for current data.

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
  "action": "government.usgis_usace_st_paul_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Other Map Labels for Mississippi River Master Plan (USACE St. Paul District)

`government.usgis_usace_st_paul_top3.get` · `GET /services/Other_Map_Labels_for_Mississippi_River_Master_Plan/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

Map labels for Mississippi River Master Plan Web Map. Best viewed between 0-36000 scale. This is based off of Annotation that can't be added as a shared layer. Annotation was converted to points and labeled in ArcGIS Pro 2.6.1.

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
  "action": "government.usgis_usace_st_paul_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by USACE St. Paul District

`government.usgis_usace_st_paul_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~44 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"RefBoundaryWatershedHUC4_MVP_Modify_for_ROC"` |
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
  "action": "government.usgis_usace_st_paul_rows.get",
  "inputs": {
    "service": "RefBoundaryWatershedHUC4_MVP_Modify_for_ROC",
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

## Not used

- `/services`: failed live test: unstable response shape

