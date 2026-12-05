# Texas Railroad Commission

Public records and map data published by Texas Railroad Commission in the United States: TexasRailRoadCommission Pipelines, Public Works Korterra Map Integration WFL1.

- **Category:** government
- **Website:** https://services3.arcgis.com/38ymeJ0buVXLAhvG/arcgis/rest/services
- **API:** https://services3.arcgis.com/38ymeJ0buVXLAhvG/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Texas Railroad Commission

`government.usgis_texas_railroad_services.list` · `GET /services` · passed 3/3 live tests, ~110 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_texas_railroad_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TexasRailRoadCommission Pipelines (Texas Railroad Commission)

`government.usgis_texas_railroad_top1.get` · `GET /services/TexasRailRoadCommission_Pipelines/FeatureServer/0/query` · passed 3/3 live tests, ~76 ms

Williamson & Travis county pipeline data downloaded from the RRC (https://rrc.texas.gov/resource-center/research/gis-viewer/)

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
  "action": "government.usgis_texas_railroad_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public Works Korterra Map Integration WFL1 (Texas Railroad Commission)

`government.usgis_texas_railroad_top2.get` · `GET /services/Public_Works_Korterra_Map_Integration_WFL1/FeatureServer/20/query` · passed 3/3 live tests, ~75 ms

Water, Stormwater, and Wastewater Distribution Systems. Also includes roadway plan, water treatment plant, street lights, signal lights, and city limits. For Korterra integration.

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
  "action": "government.usgis_texas_railroad_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Texas Railroad Commission

`government.usgis_texas_railroad_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~21 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"TexasRailRoadCommission_Pipelines"` |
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
  "action": "government.usgis_texas_railroad_rows.get",
  "inputs": {
    "service": "TexasRailRoadCommission_Pipelines",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

