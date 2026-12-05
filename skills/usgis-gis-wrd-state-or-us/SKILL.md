# gis.wrd.state.or.us

Public records and map data published by gis.wrd.state.or.us in the United States: Water Rights, Dam Facilities, Stream Gages.

- **Category:** government
- **Website:** https://gis.wrd.state.or.us/server/rest/services
- **API:** https://gis.wrd.state.or.us/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.wrd.state.or.us

`government.usgis_gis_wrd_state_services.list` · `GET /services` · passed 3/3 live tests, ~72 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_wrd_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Water Rights (gis.wrd.state.or.us)

`government.usgis_gis_wrd_state_top1.get` · `GET /services/dynamic/Water_Rights_by_Type_and_Use_WGS84/FeatureServer/3/query` · passed 3/3 live tests, ~2175 ms

Points of Diversion (POD): Water right surface Points of Diversion (POD) and groundwater Points of Appropriation (POA) locations in the state of Oregon. They are collectively referred to as PODs. ----- Places of Use (POU): Water right Places of Use (POU) in the state of Oregon.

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
  "action": "government.usgis_gis_wrd_state_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Dam Facilities (gis.wrd.state.or.us)

`government.usgis_gis_wrd_state_top2.get` · `GET /services/dynamic/Dams_WGS84/FeatureServer/0/query` · passed 3/3 live tests, ~388 ms

Large dams are defined by a dam height >= 10 feet and storage of >= 9.2 acre feet. These larger dams are within the juristiction of Oregon Water Resource Department. Large dams that are not managed by OWRD are considered "Non-Fee Dams" (apply_fee = 'NO')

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
  "action": "government.usgis_gis_wrd_state_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Stream Gages (gis.wrd.state.or.us)

`government.usgis_gis_wrd_state_top3.get` · `GET /services/dynamic/Gaging_Stations_Query_WGS84/FeatureServer/0/query` · passed 3/3 live tests, ~454 ms

Stream gage stations in Oregon.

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
  "action": "government.usgis_gis_wrd_state_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.wrd.state.or.us.

