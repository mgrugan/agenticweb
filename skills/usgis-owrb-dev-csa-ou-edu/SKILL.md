# Center for Spatial Analysis at the University of Oklahoma

Public records and map data published by Center for Spatial Analysis at the University of Oklahoma in the United States: ok cnty commissioner 2020, Dam Hazard Classification (OWRB), NWI Wetlands.

- **Category:** government
- **Website:** https://owrb-dev.csa.ou.edu/server/rest/services
- **API:** https://owrb-dev.csa.ou.edu/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Center for Spatial Analysis at the Un…

`government.usgis_owrb_csa_ou_services.list` · `GET /services` · passed 3/3 live tests, ~92 ms

List the map data services published by Center for Spatial Analysis at the University of Oklahoma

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

### Ok cnty commissioner 2020 (Center for Spatial Analysis at the University of O…

`government.usgis_owrb_csa_ou_top1.get` · `GET /services/Hosted/ok_cnty_commissioner_2020/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

This County Commissioner District dataset was prepared by the Center for Spatial Analysis at the University of Oklahoma, in cooperation with the Oklahoma Legislative Service Bureau, to capture data related to County Commissioner District boundaries for all counties.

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

### Dam Hazard Classification (OWRB) (Center for Spatial Analysis at the Universi…

`government.usgis_owrb_csa_ou_top2.get` · `GET /services/Hosted/Dam_Hazard_Classification/FeatureServer/0/query` · passed 3/3 live tests, ~67 ms

Oklahoma Dam Inventory (ODI) - Dam Locations The OWRB coordinates the Oklahoma Dam Safety Program to ensure the safety of more than 4,500 dams in the state, especially those that could impact downstream life and property. The program requires inspections every five and three years for low and signif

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

### NWI Wetlands (Center for Spatial Analysis at the University of Oklahoma)

`government.usgis_owrb_csa_ou_top3.get` · `GET /services/Hosted/NWI_Wetlands/FeatureServer/3/query` · passed 3/3 live tests, ~175 ms

National Wetlands Inventory (NWI) mapping project showing wetlands in Oklahoma.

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

## Site map

Crawled 0 page(s) on https://owrb-dev.csa.ou.edu.

