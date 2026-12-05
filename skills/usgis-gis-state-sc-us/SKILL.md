# gis.state.sc.us

Public records and map data published by gis.state.sc.us in the United States: County Boundary Polygon (SC), County Boundary Segments (SC), Municipal Council Districts.

- **Category:** government
- **Website:** https://gis.state.sc.us/arcgis/rest/services
- **API:** https://gis.state.sc.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.state.sc.us

`government.usgis_gis_state_sc_u_services.list` · `GET /services` · passed 3/3 live tests, ~57 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_state_sc_u_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### County Boundary Polygon (SC) (gis.state.sc.us)

`government.usgis_gis_state_sc_u_top1.get` · `GET /services/Geodetic/County_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

The Geodetic Survey of the South Carolina Revenue & Fiscal Affairs Office is responsible for clarifying county boundaries as defined in Chapter 3, Title 4 of the South Carolina Code of Laws. The geometries for each boundary are updated once the certified plat is filed and the appeal period is comple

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
  "action": "government.usgis_gis_state_sc_u_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### County Boundary Segments (SC) (gis.state.sc.us)

`government.usgis_gis_state_sc_u_top2.get` · `GET /services/Geodetic/County_Boundary_Survey_Lines/FeatureServer/0/query` · passed 3/3 live tests, ~94 ms

The Geodetic Survey of the South Carolina Revenue & Fiscal Affairs Office is responsible for clarifying county boundaries as defined in Chapter 3, Title 4 of the South Caroline Code of Laws. The geometries for each boundary are updated once the certified plat is filed and the appeal period is comple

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
  "action": "government.usgis_gis_state_sc_u_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Municipal Council Districts (gis.state.sc.us)

`government.usgis_gis_state_sc_u_top3.get` · `GET /services/Boundaries_Districts/Municipal_Council_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

This dataset represents municipal council districts as defined by law. Municipal council districts are approved after 2 readings and a final ordinance is passed by local government.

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
  "action": "government.usgis_gis_state_sc_u_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.state.sc.us.

