# ADEQ - Arizona Department of Environmental Quality

Public records and map data published by ADEQ - Arizona Department of Environmental Quality in the United States: AZPDES, Drywells, UST.

- **Category:** government
- **Website:** https://services.arcgis.com/SzoH1oFM2apCSkx3/arcgis/rest/services
- **API:** https://services.arcgis.com/SzoH1oFM2apCSkx3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ADEQ - Arizona Department of Environm…

`government.usgis_adeq_arizona_d_services.list` · `GET /services` · passed 3/3 live tests, ~490 ms

List the map data services published by ADEQ - Arizona Department of Environmental Quality

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_adeq_arizona_d_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AZPDES (ADEQ - Arizona Department of Environmental Quality)

`government.usgis_adeq_arizona_d_top1.get` · `GET /services/AZPDES/FeatureServer/0/query` · passed 3/3 live tests, ~131 ms

These datasets consist of Arizona Pollution Discharge Elimination System Construction General Permit (CGP) and De Minimus General Permit (DMGP) and Multi-Sector General Permit (MSGP) stormwater permit locations in Arizona.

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
  "action": "government.usgis_adeq_arizona_d_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Drywells (ADEQ - Arizona Department of Environmental Quality)

`government.usgis_adeq_arizona_d_top2.get` · `GET /services/Drywells/FeatureServer/0/query` · passed 3/3 live tests, ~579 ms

This data set is a general reference for drywells. APP program requirements apply to certain drywells and injection wells for operation and closure. An APP is required for drywells draining areas where hazardous substances are used, stored, loaded, or treated. If there is question about the status o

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
  "action": "government.usgis_adeq_arizona_d_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### UST (ADEQ - Arizona Department of Environmental Quality)

`government.usgis_adeq_arizona_d_top3.get` · `GET /services/UST/FeatureServer/0/query` · passed 3/3 live tests, ~131 ms

The dataset consists of GIS layers associated with the ADEQ Underground Storage Tank (UST) Program. Data are regenerated daily and are intended for general reference purposes only.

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
  "action": "government.usgis_adeq_arizona_d_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by ADEQ - Arizona Department of Enviro…

`government.usgis_adeq_arizona_d_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~122 ms

Get rows from any data layer published by ADEQ - Arizona Department of Environmental Quality

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"AZPDES"` |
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
  "action": "government.usgis_adeq_arizona_d_rows.get",
  "inputs": {
    "service": "AZPDES",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

