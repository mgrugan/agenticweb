# gis.occ.ok.gov

Public records and map data published by gis.occ.ok.gov in the United States: GEOLOGY, HYDROLOGY, RBDMS WELLS LF LOGS.

- **Category:** government
- **Website:** https://gis.occ.ok.gov/server/rest/services
- **API:** https://gis.occ.ok.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.occ.ok.gov

`government.usgis_gis_occ_ok_services.list` · `GET /services` · passed 3/3 live tests, ~63 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_occ_ok_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### GEOLOGY (gis.occ.ok.gov)

`government.usgis_gis_occ_ok_top1.get` · `GET /services/Hosted/GEOLOGY/FeatureServer/75/query` · passed 3/3 live tests, ~62 ms

Oklahoma geologic layers and data. Fault layers and geologic map data from Oklahoma Geological Survey. Oil and Gas plays and basins from US Energy Information Agency.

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
  "action": "government.usgis_gis_occ_ok_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HYDROLOGY (gis.occ.ok.gov)

`government.usgis_gis_occ_ok_top2.get` · `GET /services/Hosted/HYDROLOGY/FeatureServer/184/query` · passed 3/3 live tests, ~56 ms

Hydrology feature layers from Oklahoma Water Resources Board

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
  "action": "government.usgis_gis_occ_ok_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### RBDMS WELLS LF LOGS (gis.occ.ok.gov)

`government.usgis_gis_occ_ok_top3.get` · `GET /services/Hosted/RBDMS_WELLS_LF_LOGS/FeatureServer/332/query` · passed 3/3 live tests, ~56 ms

RBDMS Wells Electronic Logs Layer.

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
  "action": "government.usgis_gis_occ_ok_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.occ.ok.gov.

