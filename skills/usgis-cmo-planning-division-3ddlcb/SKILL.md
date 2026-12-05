# CMO - Planning Division

Public records and map data published by CMO - Planning Division in the United States: 2026 Bond Proposed Projects WFL1, ButlerPlace StudyArea, State of TX owned parcels.

- **Category:** government
- **Website:** https://services5.arcgis.com/3ddLCBXe1bRt7mzj/arcgis/rest/services
- **API:** https://services5.arcgis.com/3ddLCBXe1bRt7mzj/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by CMO - Planning Division

`government.usgis_cmo_planning_d_services.list` · `GET /services` · passed 3/3 live tests, ~538 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_cmo_planning_d_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 2026 Bond Proposed Projects WFL1 (CMO - Planning Division)

`government.usgis_cmo_planning_d_top1.get` · `GET /services/2026_Bond___Proposed_Projects_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~79 ms

Map of adopted 2026 Bond capital projects that were voted on by voters.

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
  "action": "government.usgis_cmo_planning_d_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### State of TX owned parcels (CMO - Planning Division)

`government.usgis_cmo_planning_d_top3.get` · `GET /services/StateTX_Parcels_View/FeatureServer/0/query` · passed 3/3 live tests, ~67 ms

Parcel data geometry and attributes. State of TX owned land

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
  "action": "government.usgis_cmo_planning_d_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by CMO - Planning Division

`government.usgis_cmo_planning_d_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"2026_Bond___Proposed_Projects_WFL1"` |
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
  "action": "government.usgis_cmo_planning_d_rows.get",
  "inputs": {
    "service": "2026_Bond___Proposed_Projects_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/ButlerPlace_StudyArea_24_03_25/FeatureServer/0/query`: failed live test: site returned an error

