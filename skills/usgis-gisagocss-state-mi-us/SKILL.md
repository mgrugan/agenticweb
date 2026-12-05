# gisagocss.state.mi.us

Public records and map data published by gisagocss.state.mi.us in the United States: Watershed Boundary - 12 Digit, Michigan All Roads, 2024 Voting Precincts.

- **Category:** government
- **Website:** https://gisagocss.state.mi.us/arcgis/rest/services
- **API:** https://gisagocss.state.mi.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gisagocss.state.mi.us

`government.usgis_gisagocss_stat_services.list` · `GET /services` · passed 3/3 live tests, ~40 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisagocss_stat_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Watershed Boundary - 12 Digit (gisagocss.state.mi.us)

`government.usgis_gisagocss_stat_top1.get` · `GET /services/OpenData/hydro/MapServer/0/query` · passed 3/3 live tests, ~111 ms

Watershed boundaries for the state of Michigan. The Hydrologic Unit Code (HUC) for this dataset is HUC 12, which means these boundaries are at a local sub-watershed level, such as tributary systems.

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
  "action": "government.usgis_gisagocss_stat_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Michigan All Roads (gisagocss.state.mi.us)

`government.usgis_gisagocss_stat_top2.get` · `GET /services/OpenData/michigan_geographic_framework/MapServer/0/query` · passed 3/3 live tests, ~98 ms

All Roads layer from the State of Michigan Geographic Framework.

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
  "action": "government.usgis_gisagocss_stat_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 2024 Voting Precincts (gisagocss.state.mi.us)

`government.usgis_gisagocss_stat_top3.get` · `GET /services/OpenData/boundaries/MapServer/0/query` · passed 3/3 live tests, ~85 ms

2024 Voting Precincts, published by gisagocss.state.mi.us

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
  "action": "government.usgis_gisagocss_stat_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisagocss.state.mi.us.

