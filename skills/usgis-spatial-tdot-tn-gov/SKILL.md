# Tennessee Department of Transportation

Public records and map data published by Tennessee Department of Transportation in the United States: Projects Survey Control Points, TDOT Producer List Plants, Tennessee STIP Projects.

- **Category:** government
- **Website:** https://spatial.tdot.tn.gov/arcgis/rest/services
- **API:** https://spatial.tdot.tn.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Tennessee Department of Transportation

`government.usgis_spatial_tdot_t_services.list` · `GET /services` · passed 3/3 live tests, ~486 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_spatial_tdot_t_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Projects Survey Control Points (Tennessee Department of Transportation)

`government.usgis_spatial_tdot_t_top1.get` · `GET /services/Projects/Projects_Survey_Control_Points/FeatureServer/0/query` · passed 3/3 live tests, ~398 ms

The purpose of this data set is to keep all the pertinent information for TDOT's Project Survey Control Points organized in a searchable database and display the location of those points on a map to make them easy to find.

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
  "action": "government.usgis_spatial_tdot_t_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TDOT Producer List Plants (Tennessee Department of Transportation)

`government.usgis_spatial_tdot_t_top2.get` · `GET /services/Materials_and_Tests/Producer_List_Plants/FeatureServer/0/query` · passed 3/3 live tests, ~64 ms

Material Producer plant locations for the Tennessee Department of Transportation.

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
  "action": "government.usgis_spatial_tdot_t_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tennessee STIP Projects (Tennessee Department of Transportation)

`government.usgis_spatial_tdot_t_top3.get` · `GET /services/Roadway_Projects/STIP_Projects/FeatureServer/0/query` · passed 3/3 live tests, ~93 ms

Tennessee Statewide Transportation Improvement Program projects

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
  "action": "government.usgis_spatial_tdot_t_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://spatial.tdot.tn.gov.

