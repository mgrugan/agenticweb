# GIS Division of the Utah County Information Systems Department

Public records and map data published by GIS Division of the Utah County Information Systems Department in the United States: Public Land Survey Data, 2020 General Plan Land Use Map, Mapleton Boundary June 2017.

- **Category:** government
- **Website:** https://services1.arcgis.com/BrJrVYDObuVeZdbH/arcgis/rest/services
- **API:** https://services1.arcgis.com/BrJrVYDObuVeZdbH/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by GIS Division of the Utah County Infor…

`government.usgis_gis_division_o_services.list` · `GET /services` · passed 3/3 live tests, ~149 ms

List the map data services published by GIS Division of the Utah County Information Systems Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_division_o_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Public Land Survey Data (GIS Division of the Utah County Information Systems …

`government.usgis_gis_division_o_top1.get` · `GET /services/Public_Land_Survey_Data/FeatureServer/1/query` · passed 3/3 live tests, ~166 ms

Public Land Survey System data with Townships, Sections, 1/4 1/4's, special surveys and PLSS Survey Points.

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
  "action": "government.usgis_gis_division_o_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Mapleton Boundary June 2017 (GIS Division of the Utah County Information Syst…

`government.usgis_gis_division_o_top3.get` · `GET /services/Mapleton_Boundary_June_2017/FeatureServer/0/query` · passed 3/3 live tests, ~154 ms

Cities in Utah County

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
  "action": "government.usgis_gis_division_o_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by GIS Division of the Utah County Inf…

`government.usgis_gis_division_o_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~5 ms

Get rows from any data layer published by GIS Division of the Utah County Information Systems Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Public_Land_Survey_Data"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_gis_division_o_rows.get",
  "inputs": {
    "service": "Public_Land_Survey_Data",
    "layer": 1,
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

- `/services/2020GeneralPlan/FeatureServer/1/query`: failed live test: site returned an error

