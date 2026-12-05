# gis.bostonplans.org

Public records and map data published by gis.bostonplans.org in the United States: Boston Neighborhood Boundaries, Precincts 2022 - U.S. Census 2020, Census Tracts Boston (2020).

- **Category:** government
- **Website:** https://gis.bostonplans.org/hosting/rest/services
- **API:** https://gis.bostonplans.org/hosting/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.bostonplans.org

`government.usgis_gis_bostonplan_services.list` · `GET /services` · passed 3/3 live tests, ~81 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_bostonplan_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Boston Neighborhood Boundaries (gis.bostonplans.org)

`government.usgis_gis_bostonplan_top1.get` · `GET /services/Hosted/Boston_Neighborhood_Boundaries/FeatureServer/5/query` · passed 3/3 live tests, ~87 ms

Boston Neighborhood Boundaries created by the City of Boston Planning Department for planning and research purposes.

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
  "action": "government.usgis_gis_bostonplan_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Precincts 2022 - U.S. Census 2020 (gis.bostonplans.org)

`government.usgis_gis_bostonplan_top2.get` · `GET /services/Precincts_2022_Census20/FeatureServer/141/query` · passed 3/3 live tests, ~74 ms

2020 Decennial Census redistricting data at the precinct level for the City of Boston.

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
  "action": "government.usgis_gis_bostonplan_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Census Tracts Boston (2020) (gis.bostonplans.org)

`government.usgis_gis_bostonplan_top3.get` · `GET /services/Hosted/Census_2020_Tracts/FeatureServer/0/query` · passed 3/3 live tests, ~52 ms

2020 Census Tract boundaries for the City of Boston, Massachusetts. U.S. Census TIGER/Line boundaries modified to align with Boston’s citywide extent.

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
  "action": "government.usgis_gis_bostonplan_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by gis.bostonplans.org

`government.usgis_gis_bostonplan_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~64 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Precincts_2022_Census20"` |
| `layer` | yes | integer | `141` |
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
  "action": "government.usgis_gis_bostonplan_rows.get",
  "inputs": {
    "service": "Precincts_2022_Census20",
    "layer": 141,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.bostonplans.org.

