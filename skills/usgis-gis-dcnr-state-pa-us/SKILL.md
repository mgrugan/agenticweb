# DCNR

Public records and map data published by DCNR in the United States: Pennsylvania Local Park Boundaries, State Forest Boundaries, Earthquakes in Pennsylvania (1724–2003).

- **Category:** government
- **Website:** https://www.gis.dcnr.state.pa.us/agsprod/rest/services
- **API:** https://www.gis.dcnr.state.pa.us/agsprod/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by DCNR

`government.usgis_gis_dcnr_state_services.list` · `GET /services` · passed 3/3 live tests, ~65 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_dcnr_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Pennsylvania Local Park Boundaries (DCNR)

`government.usgis_gis_dcnr_state_top1.get` · `GET /services/BRC/LocalParks/MapServer/0/query` · passed 3/3 live tests, ~299 ms

PA Local Parks boundaries. Feature service from Pennsylvania Department of Conservation and Natural Resources (PA DCNR)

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
  "action": "government.usgis_gis_dcnr_state_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### State Forest Boundaries (DCNR)

`government.usgis_gis_dcnr_state_top2.get` · `GET /services/BOF/State_Forests/MapServer/0/query` · passed 3/3 live tests, ~344 ms

Pennsylvania State Forest Boundaries - State forest boundaries within Pennsylvania with forest district and proposed and official wild/natural area boundaries embedded.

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
  "action": "government.usgis_gis_dcnr_state_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Earthquakes in Pennsylvania (1724–2003) (DCNR)

`government.usgis_gis_dcnr_state_top3.get` · `GET /services/topo/DataSharing/MapServer/0/query` · passed 3/3 live tests, ~87 ms

Geo feature service connected directly to PA Department of Conservation & Natural Resources (PA DCNR)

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
  "action": "government.usgis_gis_dcnr_state_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.gis.dcnr.state.pa.us.

