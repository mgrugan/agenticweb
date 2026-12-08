# Vermont Center for Geographic Information

Public records and map data published by Vermont Center for Geographic Information in the United States: Lab 3 WFL1, GIS2 Lab 3 Model Builder Initial Optimal Areas Raster WFL1, Vermont School Final Site Selection WFL1.

- **Category:** government
- **Website:** https://services2.arcgis.com/6Miy5NqQWjMYTGFY/arcgis/rest/services
- **API:** https://services2.arcgis.com/6Miy5NqQWjMYTGFY/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Vermont Center for Geographic Informa…

`government.usgis_vermont_center_services.list` · `GET /services` · passed 3/3 live tests, ~10845 ms

List the map data services published by Vermont Center for Geographic Information

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_vermont_center_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Lab 3 WFL1 (Vermont Center for Geographic Information)

`government.usgis_vermont_center_top1.get` · `GET /services/Lab_3_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~93 ms

Final Site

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
  "action": "government.usgis_vermont_center_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GIS2 Lab 3 Model Builder Initial Optimal Areas Raster WFL1 (Vermont Center fo…

`government.usgis_vermont_center_top2.get` · `GET /services/GIS2_Lab_3_Model_Builder__Initial_Optimal_Areas_Raster_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~83 ms

a suitability analysis map created using model builder, showing optimal areas before a majority filter function was applied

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
  "action": "government.usgis_vermont_center_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Vermont School Final Site Selection WFL1 (Vermont Center for Geographic Infor…

`government.usgis_vermont_center_top3.get` · `GET /services/Vermont_School_Final_Site_Selection_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

Final site selection following multi-criteria analysis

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
  "action": "government.usgis_vermont_center_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Vermont Center for Geographic Infor…

`government.usgis_vermont_center_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~10 ms

Get rows from any data layer published by Vermont Center for Geographic Information

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Lab_3_WFL1"` |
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
  "action": "government.usgis_vermont_center_rows.get",
  "inputs": {
    "service": "Lab_3_WFL1",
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

