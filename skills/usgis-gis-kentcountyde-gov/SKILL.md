# gis.kentcountyde.gov

Public records and map data published by gis.kentcountyde.gov in the United States: Addresses, Delaware Kent County Parcels 2.0, Zoning Districts.

- **Category:** government
- **Website:** https://gis.kentcountyde.gov/server/rest/services
- **API:** https://gis.kentcountyde.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.kentcountyde.gov

`government.usgis_gis_kentcounty_services.list` · `GET /services` · passed 3/3 live tests, ~292 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_kentcounty_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Addresses (gis.kentcountyde.gov)

`government.usgis_gis_kentcounty_top1.get` · `GET /services/EmergencyManagement/Addresses/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

Addresses within Kent County, Delaware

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
  "action": "government.usgis_gis_kentcounty_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Delaware Kent County Parcels 2.0 (gis.kentcountyde.gov)

`government.usgis_gis_kentcounty_top2.get` · `GET /services/Parcels/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~61 ms

Kent County, Delaware, Parcels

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
  "action": "government.usgis_gis_kentcounty_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Zoning Districts (gis.kentcountyde.gov)

`government.usgis_gis_kentcounty_top3.get` · `GET /services/LandUse/PlanningData/FeatureServer/0/query` · passed 3/3 live tests, ~412 ms

Official zoning district map of Kent County, DE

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
  "action": "government.usgis_gis_kentcounty_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.kentcountyde.gov.

