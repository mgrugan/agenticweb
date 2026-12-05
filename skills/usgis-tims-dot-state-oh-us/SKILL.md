# tims.dot.state.oh.us

Public records and map data published by tims.dot.state.oh.us in the United States: State & US Bike Routes - Cuyahoga County - ODOT, ODOT - Rail Lines (Cuyahoga County), Ohio River Mile Markers.

- **Category:** government
- **Website:** https://tims.dot.state.oh.us/ags/rest/services
- **API:** https://tims.dot.state.oh.us/ags/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by tims.dot.state.oh.us

`government.usgis_tims_dot_state_services.list` · `GET /services` · passed 3/3 live tests, ~59 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_tims_dot_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### State & US Bike Routes - Cuyahoga County - ODOT (tims.dot.state.oh.us)

`government.usgis_tims_dot_state_top1.get` · `GET /services/Roadway_Information/State_and_US_Bike_Routes/MapServer/0/query` · passed 3/3 live tests, ~59 ms

The ODOT State and U.S. Bike Routes dataset, provided by Ohio’s Department of Transportation (ODOT) through their TIMS REST Services, contains detailed information on state and federal bike routes within Cuyahoga County.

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
  "action": "government.usgis_tims_dot_state_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ODOT - Rail Lines (Cuyahoga County) (tims.dot.state.oh.us)

`government.usgis_tims_dot_state_top2.get` · `GET /services/Assets/Rail_Lines/FeatureServer/0/query` · passed 3/3 live tests, ~125 ms

The ODOT Rail Lines dataset, provided by Ohio’s Department of Transportation (ODOT) through their TIMS REST Services, contains information on railroad infrastructure in Cuyahoga County.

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
  "action": "government.usgis_tims_dot_state_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ohio River Mile Markers (tims.dot.state.oh.us)

`government.usgis_tims_dot_state_top3.get` · `GET /services/Environmental/Ohio_River_Mile_Markers/MapServer/0/query` · passed 3/3 live tests, ~92 ms

Sequential mile positions of the Ohio River within the bounds of the State of Ohio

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
  "action": "government.usgis_tims_dot_state_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://tims.dot.state.oh.us.

