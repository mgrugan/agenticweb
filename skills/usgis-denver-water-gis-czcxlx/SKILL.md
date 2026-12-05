# Denver Water – GIS

Public records and map data published by Denver Water – GIS in the United States: Colorado Mask With Water Waste Survey Area Removed, Water Waste Reporting Area, DW CollectionSystem AGOL.

- **Category:** government
- **Website:** https://services.arcgis.com/czCXlxn6hYtK4vdg/arcgis/rest/services
- **API:** https://services.arcgis.com/czCXlxn6hYtK4vdg/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Denver Water – GIS

`government.usgis_denver_water_g_services.list` · `GET /services` · passed 3/3 live tests, ~836 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_denver_water_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Colorado Mask With Water Waste Survey Area Removed (Denver Water – GIS)

`government.usgis_denver_water_g_top1.get` · `GET /services/ColoradoBounday_WO_SA/FeatureServer/0/query` · passed 3/3 live tests, ~129 ms

Generalized Colorado boundary layer with the water waste service area removed for cartographic masking and visual emphasis in maps and dashboards.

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
  "action": "government.usgis_denver_water_g_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Water Waste Reporting Area (Denver Water – GIS)

`government.usgis_denver_water_g_top2.get` · `GET /services/WasteWaterSurvey_AOI/FeatureServer/0/query` · passed 3/3 live tests, ~123 ms

Boundary layer defining the Denver Water area used for water waste reporting and review.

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
  "action": "government.usgis_denver_water_g_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Denver Water – GIS

`government.usgis_denver_water_g_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~86 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ColoradoBounday_WO_SA"` |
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
  "action": "government.usgis_denver_water_g_rows.get",
  "inputs": {
    "service": "ColoradoBounday_WO_SA",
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

## Not used

- `/services/DW_CollectionSystem_AGOL/FeatureServer/0/query`: failed live test: site returned an error

