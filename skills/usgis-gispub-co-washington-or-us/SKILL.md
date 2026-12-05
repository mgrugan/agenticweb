# gispub.co.washington.or.us

Public records and map data published by gispub.co.washington.or.us in the United States: Tax Lot - se, ODOT Traffic Cameras, Tax Lots.

- **Category:** government
- **Website:** https://gispub.co.washington.or.us/server/rest/services
- **API:** https://gispub.co.washington.or.us/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gispub.co.washington.or.us

`government.usgis_gispub_washing_services.list` · `GET /services` · passed 3/3 live tests, ~65 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gispub_washing_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tax Lot - se (gispub.co.washington.or.us)

`government.usgis_gispub_washing_top1.get` · `GET /services/LUT_ETS/Survey_Explorer/MapServer/0/query` · passed 3/3 live tests, ~97 ms

Tax Lot - se, published by gispub.co.washington.or.us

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
  "action": "government.usgis_gispub_washing_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ODOT Traffic Cameras (gispub.co.washington.or.us)

`government.usgis_gispub_washing_top2.get` · `GET /services/LUT_PDS/Transportation_Layers/MapServer/41/query` · passed 3/3 live tests, ~3605 ms

ODOT traffic cameras.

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
  "action": "government.usgis_gispub_washing_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tax Lots (gispub.co.washington.or.us)

`government.usgis_gispub_washing_top3.get` · `GET /services/Open_Data/Open_Data_AGOL/MapServer/0/query` · passed 3/3 live tests, ~154 ms

Representation of tax lot boundaries and most commonly used assessor's information. For more precise spatial location of a particular tax lot boundary check the individual tax map in A&T.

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
  "action": "government.usgis_gispub_washing_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gispub.co.washington.or.us.

