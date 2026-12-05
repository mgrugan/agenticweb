# Department of City Planning (DCP)

Public records and map data published by Department of City Planning (DCP) in the United States: NYC H2O WaterSystemMap3, NYC H2O WaterSystemMap2, MS4 Outfalls Points.

- **Category:** government
- **Website:** https://services9.arcgis.com/jzHsRPm3d1aMJuBp/arcgis/rest/services
- **API:** https://services9.arcgis.com/jzHsRPm3d1aMJuBp/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Department of City Planning (DCP)

`government.usgis_department_of_services.list` · `GET /services` · passed 3/3 live tests, ~273 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_department_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NYC H2O WaterSystemMap3 (Department of City Planning (DCP))

`government.usgis_department_of_top1.get` · `GET /services/NYC_H2O_WaterSystemMap3/FeatureServer/0/query` · passed 3/3 live tests, ~152 ms

NYC H2O Water System Map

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
  "action": "government.usgis_department_of_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NYC H2O WaterSystemMap2 (Department of City Planning (DCP))

`government.usgis_department_of_top2.get` · `GET /services/NYC_H2O_WaterSystemMap2/FeatureServer/0/query` · passed 3/3 live tests, ~152 ms

NYC H2O Water System Map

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
  "action": "government.usgis_department_of_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MS4 Outfalls Points (Department of City Planning (DCP))

`government.usgis_department_of_top3.get` · `GET /services/MS4_Outfalls_Points/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

New York City’s Municipal Separate Storm Sewer System (MS4) Stormwater Management Program is a multiagency effort led by the Department of Environmental Protection (DEP) to reduce pollution in stormwater runoff in the MS4 Area of NYC. This Preliminar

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
  "action": "government.usgis_department_of_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Department of City Planning (DCP)

`government.usgis_department_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~139 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NYC_H2O_WaterSystemMap3"` |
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
  "action": "government.usgis_department_of_rows.get",
  "inputs": {
    "service": "NYC_H2O_WaterSystemMap3",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

