# Department of City Planning

Public records and map data published by Department of City Planning in the United States: ADED wPollSiteAssignments, GE2025 Election Day Sites with Assigned ADED, ADED with PollSiteAssignments GE2026.

- **Category:** government
- **Website:** https://services5.arcgis.com/HY1I9TALd09DD1eW/arcgis/rest/services
- **API:** https://services5.arcgis.com/HY1I9TALd09DD1eW/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Department of City Planning

`government.usgis_department_of_services.list` · `GET /services` · passed 3/3 live tests, ~190 ms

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

### ADED wPollSiteAssignments (Department of City Planning)

`government.usgis_department_of_top1.get` · `GET /services/GE2024_ADED_wPollSiteAssignments/FeatureServer/7/query` · passed 3/3 live tests, ~136 ms

ADED geographies (water included) with EV and ED poll site assignments updated for each election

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

### GE2025 Election Day Sites with Assigned ADED (Department of City Planning)

`government.usgis_department_of_top2.get` · `GET /services/GE2025_Election_Day_Sites_with_Assigned_ADED/FeatureServer/0/query` · passed 3/3 live tests, ~153 ms

APS_GE2025_20251007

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

### ADED with PollSiteAssignments GE2026 (Department of City Planning)

`government.usgis_department_of_top3.get` · `GET /services/ADED_with_PollSiteAssignments_GE2026/FeatureServer/11/query` · passed 3/3 live tests, ~95 ms

ADEDs (water included) from NYC DCP, joined to ADED equiv table to provide early voting and election day poll site assignments.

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

### Get rows from any data layer published by Department of City Planning

`government.usgis_department_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~48 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"GE2024_ADED_wPollSiteAssignments"` |
| `layer` | yes | integer | `7` |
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
    "service": "GE2024_ADED_wPollSiteAssignments",
    "layer": 7,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

