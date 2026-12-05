# gis.indot.in.gov

Public records and map data published by gis.indot.in.gov in the United States: Indiana Functional Class Inventory, Indiana Road Inventory.

- **Category:** government
- **Website:** https://gis.indot.in.gov/ro/rest/services
- **API:** https://gis.indot.in.gov/ro/rest
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.indot.in.gov

`government.usgis_gis_indot_in_services.list` · `GET /services` · passed 3/3 live tests, ~71 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_indot_in_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Indiana Road Inventory (gis.indot.in.gov)

`government.usgis_gis_indot_in_top2.get` · `GET /services/DOT/RO_RandH_Organization_Default/FeatureServer/5/query` · passed 3/3 live tests, ~143 ms

Indiana statewide road inventory line data maintained by INDOT. The service documents roadway segments, route identification, jurisdiction, and road system information for transportation management.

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
  "action": "government.usgis_gis_indot_in_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.indot.in.gov.

## Not used

- `/services/RAH_GIO_Collaboration/LRSE_Functional_Class/FeatureServer/22/query`: failed live test: timeout

