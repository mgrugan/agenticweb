# Oregon Parks and Recreation Department

Public records and map data published by Oregon Parks and Recreation Department in the United States: Oregon State Park Status, Oregon State Parks Hunting Areas.

- **Category:** government
- **Website:** https://gis.prd.state.or.us/arcgis/rest/services
- **API:** https://gis.prd.state.or.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Oregon Parks and Recreation Department

`government.usgis_gis_prd_state_services.list` · `GET /services` · passed 3/3 live tests, ~60 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_prd_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Oregon State Park Status (Oregon Parks and Recreation Department)

`government.usgis_gis_prd_state_top1.get` · `GET /services/Land_Ownership/LO_STATE_PARK_STATUS/FeatureServer/0/query` · passed 3/3 live tests, ~2041 ms

Current status of open and closed Oregon state parks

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
  "action": "government.usgis_gis_prd_state_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Oregon State Parks Hunting Areas (Oregon Parks and Recreation Department)

`government.usgis_gis_prd_state_top2.get` · `GET /services/Admin_boundaries/AD_OPRD_HUNTING_AREAS/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

This dataset describes the areas within Oregon State Parks that are open to hunting. Oregon Administrative Rule (OAR) 736-010-0055 provides for the OPRD Hunting Map to be used for the location and details on game species permitted to be taken within a State Park.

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
  "action": "government.usgis_gis_prd_state_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.prd.state.or.us.

