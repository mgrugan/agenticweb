# California Governor’s Office of Land Use and Climate Innovation

Public records and map data published by California Governor’s Office of Land Use and Climate Innovation in the United States: VCP Visualization, California Fifth Climate Assessment Regions, VCP Block Groups.

- **Category:** government
- **Website:** https://services8.arcgis.com/Xr1lDrwMv89PhjD9/arcgis/rest/services
- **API:** https://services8.arcgis.com/Xr1lDrwMv89PhjD9/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California Governor’s Office of Land …

`government.usgis_california_gov_services.list` · `GET /services` · passed 3/3 live tests, ~276 ms

List the map data services published by California Governor’s Office of Land Use and Climate Innovation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_california_gov_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### VCP Visualization (California Governor’s Office of Land Use and Climate Innov…

`government.usgis_california_gov_top1.get` · `GET /services/VCP_New_Main/FeatureServer/0/query` · passed 3/3 live tests, ~268 ms

This is the main table for visualizing the intersection between climate risk and social vulnerability in the Vulnerable Communities Platform (VCP). This is only for visualization. If you are looking for VCP data try VCP Tracts, VCP BlockGroups, VCP ZCTA or VCP CDP.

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
  "action": "government.usgis_california_gov_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### California Fifth Climate Assessment Regions (California Governor’s Office of …

`government.usgis_california_gov_top2.get` · `GET /services/California_Fifth_Climate_Assessment_Regions/FeatureServer/0/query` · passed 3/3 live tests, ~166 ms

Regions for California's Fifth Climate Assessment used by report teams and for other related works.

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
  "action": "government.usgis_california_gov_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### VCP Block Groups (California Governor’s Office of Land Use and Climate Innova…

`government.usgis_california_gov_top3.get` · `GET /services/VCP_BlockGroups/FeatureServer/6/query` · passed 3/3 live tests, ~220 ms

This is the core data for the Vulnerable Communities Platform (VCP) aggregated at census block group level.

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
  "action": "government.usgis_california_gov_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by California Governor’s Office of Lan…

`government.usgis_california_gov_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

Get rows from any data layer published by California Governor’s Office of Land Use and Climate Innovation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"VCP_New_Main"` |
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
  "action": "government.usgis_california_gov_rows.get",
  "inputs": {
    "service": "VCP_New_Main",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

