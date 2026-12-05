# owrb.csa.ou.edu

Public records and map data published by owrb.csa.ou.edu in the United States: Wells with Water Level Data, NWI Wetlands, Permitted Surface Water Diversion Points.

- **Category:** government
- **Website:** https://owrb.csa.ou.edu/server/rest/services
- **API:** https://owrb.csa.ou.edu/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by owrb.csa.ou.edu

`government.usgis_owrb_csa_ou_services.list` · `GET /services` · passed 3/3 live tests, ~763 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_owrb_csa_ou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Wells with Water Level Data (owrb.csa.ou.edu)

`government.usgis_owrb_csa_ou_top1.get` · `GET /services/Wells_with_Water_Level_Data/FeatureServer/1/query` · passed 3/3 live tests, ~150 ms

Groundwater wells with water level data stored in the AWQMS database.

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
  "action": "government.usgis_owrb_csa_ou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NWI Wetlands (owrb.csa.ou.edu)

`government.usgis_owrb_csa_ou_top2.get` · `GET /services/Hosted/NWI_Wetlands/FeatureServer/3/query` · passed 3/3 live tests, ~115 ms

The present goal of the Service is to provide the citizens of the United States and its Trust Territories with current geospatially referenced information on the status, extent, characteristics and functions of wetlands, riparian, deepwater and related aquatic habitats in priority areas to promote t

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
  "action": "government.usgis_owrb_csa_ou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Permitted Surface Water Diversion Points (owrb.csa.ou.edu)

`government.usgis_owrb_csa_ou_top3.get` · `GET /services/Water_Rights/Water_Rights/MapServer/0/query` · passed 3/3 live tests, ~708 ms

Sourced from the Oklahoma Water Resource Board (OWRB).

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
  "action": "government.usgis_owrb_csa_ou_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by owrb.csa.ou.edu

`government.usgis_owrb_csa_ou_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~446 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Wells_with_Water_Level_Data"` |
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
  "action": "government.usgis_owrb_csa_ou_rows.get",
  "inputs": {
    "service": "Wells_with_Water_Level_Data",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://owrb.csa.ou.edu.

