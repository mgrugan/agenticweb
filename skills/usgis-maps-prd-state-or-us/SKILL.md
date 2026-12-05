# Oregon Parks and Recreation Department

Public records and map data published by Oregon Parks and Recreation Department in the United States: Oregon State Parks, Oregon Emergency Beach Signs and Access Points, Vegetation Line (Coastal).

- **Category:** government
- **Website:** https://maps.prd.state.or.us/arcgis/rest/services
- **API:** https://maps.prd.state.or.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Oregon Parks and Recreation Department

`government.usgis_maps_prd_state_services.list` · `GET /services` · passed 3/3 live tests, ~62 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_prd_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Oregon State Parks (Oregon Parks and Recreation Department)

`government.usgis_maps_prd_state_top1.get` · `GET /services/Land_ownership/Oregon_State_Parks/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

Oregon State Park Boundaries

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
  "action": "government.usgis_maps_prd_state_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Oregon Emergency Beach Signs and Access Points (Oregon Parks and Recreation D…

`government.usgis_maps_prd_state_top2.get` · `GET /services/Infrastructure/EmergencyBeachSigns/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

Oregon emergency beach signs and access point locations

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
  "action": "government.usgis_maps_prd_state_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Vegetation Line (Coastal) (Oregon Parks and Recreation Department)

`government.usgis_maps_prd_state_top3.get` · `GET /services/Admin_boundaries/AD_Vegetation_Lines/FeatureServer/0/query` · passed 3/3 live tests, ~78 ms

This map is designed to be used as a reference for the purpose of identifying lands subject to the Oregon Department of Parks and Recreation's authority to regulate improvements on the ocean shore.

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
  "action": "government.usgis_maps_prd_state_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.prd.state.or.us.

