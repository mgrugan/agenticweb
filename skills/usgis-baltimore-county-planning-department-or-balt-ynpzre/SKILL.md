# Baltimore County Planning Department or Baltimore County Government

Public records and map data published by Baltimore County Planning Department or Baltimore County Government in the United States: Baltimore County Social Vulnerability Index, Arbutus Sustainable Community Proposed Boundary, Cultural Assets.

- **Category:** government
- **Website:** https://services2.arcgis.com/Ynpzre7M7vSGY7dh/arcgis/rest/services
- **API:** https://services2.arcgis.com/Ynpzre7M7vSGY7dh/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Baltimore County Planning Department …

`government.usgis_baltimore_coun_services.list` · `GET /services` · passed 3/3 live tests, ~1145 ms

List the map data services published by Baltimore County Planning Department or Baltimore County Government

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_baltimore_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Baltimore County Social Vulnerability Index (Baltimore County Planning Depart…

`government.usgis_baltimore_coun_top1.get` · `GET /services/Baltimore_County_Social_Vulnerability_Index/FeatureServer/0/query` · passed 3/3 live tests, ~186 ms

Maryland-specific scoring at the census tract level. CDC's Social Vulnerability Index (SVI) is a tool, created by the Geospatial Research, Analysis & Services Program (GRASP)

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
  "action": "government.usgis_baltimore_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Cultural Assets (Baltimore County Planning Department or Baltimore County Gov…

`government.usgis_baltimore_coun_top3.get` · `GET /services/CulturalAssets/FeatureServer/10/query` · passed 3/3 live tests, ~74 ms

The Cultural Asset Inventory is a curated list of significant places, historical markers and memorials, and art pieces throughout Baltimore County.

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
  "action": "government.usgis_baltimore_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Baltimore County Planning Departmen…

`government.usgis_baltimore_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~5 ms

Get rows from any data layer published by Baltimore County Planning Department or Baltimore County Government

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Baltimore_County_Social_Vulnerability_Index"` |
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
  "action": "government.usgis_baltimore_coun_rows.get",
  "inputs": {
    "service": "Baltimore_County_Social_Vulnerability_Index",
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

## Not used

- `/services/Arbutus_Sustainable_Community_Proposed_Boundary/FeatureServer/0/query`: failed live test: site returned an error

