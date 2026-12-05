# gis.ardot.gov

Public records and map data published by gis.ardot.gov in the United States: Arkansas Road Inventory, Public Land Boundary (polygon).

- **Category:** government
- **Website:** https://gis.ardot.gov/referenced/rest/services
- **API:** https://gis.ardot.gov/referenced/rest
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.ardot.gov

`government.usgis_gis_ardot_services.list` · `GET /services` · passed 3/3 live tests, ~362 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_ardot_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Arkansas Road Inventory (gis.ardot.gov)

`government.usgis_gis_ardot_top1.get` · `GET /services/SIR_TIS/RoadInvDissolves/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

This data set contains road inventory for the state of Arkansas. This file contains roads that pertain to state and federal funding and additional roads used for ArDOT planning purposes. This file should only be used as a graphical representation and general reporting. Field verification should alwa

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
  "action": "government.usgis_gis_ardot_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public Land Boundary (polygon) (gis.ardot.gov)

`government.usgis_gis_ardot_top2.get` · `GET /services/TPP_GISMapping/CORE_BASE_LAYERS/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

The Public Lands Boundaries database contains known titles, acres, city, county, quad, type, source and verified fields. Known areas are of City parks, Local parks, County Parks, Parks, Wayside parks, Recreational and Public Use Area, State Parks, Natural Areas, National Wildlife Refuge, Wildlife Ma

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
  "action": "government.usgis_gis_ardot_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.ardot.gov.

