# City of Lakewood GIS & City of Lakewood Economic Development

Public records and map data published by City of Lakewood GIS & City of Lakewood Economic Development in the United States: Lakewood Reverse City Boundary AGOLHosted, West Alameda Avenue Corridor Reinvestment District — LRA (Hosted Feature Layer), City of Lakewood West Colfax Reinve….

- **Category:** government
- **Website:** https://services.arcgis.com/PFikmPaTMlt2KX1O/arcgis/rest/services
- **API:** https://services.arcgis.com/PFikmPaTMlt2KX1O/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Lakewood GIS & City of Lakewo…

`government.usgis_city_of_lakewo_services.list` · `GET /services` · passed 3/3 live tests, ~363 ms

List the map data services published by City of Lakewood GIS & City of Lakewood Economic Development

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_lakewo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Lakewood Reverse City Boundary AGOLHosted (City of Lakewood GIS & City of Lak…

`government.usgis_city_of_lakewo_top1.get` · `GET /services/Lakewood_Reverse_City_Boundary_AGOLHosted/FeatureServer/8/query` · passed 3/3 live tests, ~164 ms

The Reverse City Boundary shows areas not incorporated by the City of Lakewood. Colorado. A typical purpose is to frame the city as the Area of Intrest. This layer is hosted on AGOL and needs to be updated if the boundary changes.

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
  "action": "government.usgis_city_of_lakewo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### West Alameda Avenue Corridor Reinvestment District — LRA (Hosted Feature Laye…

`government.usgis_city_of_lakewo_top2.get` · `GET /services/ED_LRA_WAlameda/FeatureServer/0/query` · passed 3/3 live tests, ~162 ms

The City of Lakewood West Alameda Avenue Reinvestment District hosted feature layer outlines the boundary of the designated area within the West Alameda Avenue region of Lakewood focused on revitalization and economic development. This district is part of the city's strategic efforts to support mixe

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
  "action": "government.usgis_city_of_lakewo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City of Lakewood West Colfax Reinvestment District — LRA (Hosted Feature Laye…

`government.usgis_city_of_lakewo_top3.get` · `GET /services/ED_LRA_WColfax/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

The City of Lakewood West Colfax Reinvestment District hosted feature layer outlines the boundary of the designated area within the West Colfax region of Lakewood focused on revitalization and economic development. This district is part of the city's strategic efforts to support mixed-use developmen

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
  "action": "government.usgis_city_of_lakewo_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Lakewood GIS & City of Lake…

`government.usgis_city_of_lakewo_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~44 ms

Get rows from any data layer published by City of Lakewood GIS & City of Lakewood Economic Development

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Lakewood_Reverse_City_Boundary_AGOLHosted"` |
| `layer` | yes | integer | `8` |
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
  "action": "government.usgis_city_of_lakewo_rows.get",
  "inputs": {
    "service": "Lakewood_Reverse_City_Boundary_AGOLHosted",
    "layer": 8,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

