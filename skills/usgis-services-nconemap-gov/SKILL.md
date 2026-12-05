# services.nconemap.gov

Public records and map data published by services.nconemap.gov in the United States: North Carolina Parcels (Centroids), North Carolina Voting Precincts, Public Water Supply Water Sources.

- **Category:** government
- **Website:** https://services.nconemap.gov/secure/rest/services
- **API:** https://services.nconemap.gov/secure/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by services.nconemap.gov

`government.usgis_services_ncone_services.list` · `GET /services` · passed 3/3 live tests, ~124 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_services_ncone_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### North Carolina Parcels (Centroids) (services.nconemap.gov)

`government.usgis_services_ncone_top1.get` · `GET /services/NC1Map_Parcels/MapServer/0/query` · passed 3/3 live tests, ~57 ms

This dataset was generated to publish an aggregated set of parcel polygons for as many North Carolina counties as practical to serve business needs that require information from multiple counties, e.g., response to a natural disaster, analysis of economic development potential, environmental assessm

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
  "action": "government.usgis_services_ncone_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### North Carolina Voting Precincts (services.nconemap.gov)

`government.usgis_services_ncone_top2.get` · `GET /services/NC1Map_Boundaries/MapServer/0/query` · passed 3/3 live tests, ~70 ms

The locations of voting precincts in North Carolina.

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
  "action": "government.usgis_services_ncone_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.nconemap.gov.

## Not used

- `/services/NC1Map_Water_Sources/MapServer/1/query`: failed live test: site returned an error

