# Oregon Department of State Lands

Public records and map data published by Oregon Department of State Lands in the United States: Oregon-Owned Waterways Public, SLIS Public.

- **Category:** government
- **Website:** https://maps.dsl.state.or.us/arcgis/rest/services
- **API:** https://maps.dsl.state.or.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Oregon Department of State Lands

`government.usgis_maps_dsl_state_services.list` · `GET /services` · passed 3/3 live tests, ~469 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_dsl_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Oregon-Owned Waterways Public (Oregon Department of State Lands)

`government.usgis_maps_dsl_state_top1.get` · `GET /services/Bend/Publicly_Owned_Waterways/FeatureServer/0/query` · passed 3/3 live tests, ~741 ms

Waterways that are publicly owned by the State of Oregon.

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
  "action": "government.usgis_maps_dsl_state_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SLIS Public (Oregon Department of State Lands)

`government.usgis_maps_dsl_state_top2.get` · `GET /services/SlisPublic/FeatureServer/0/query` · passed 3/3 live tests, ~278 ms

State Land Inventory System from the Oregon Department of State Lands.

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
  "action": "government.usgis_maps_dsl_state_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Oregon Department of State Lands

`government.usgis_maps_dsl_state_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~429 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SlisPublic"` |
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
  "action": "government.usgis_maps_dsl_state_rows.get",
  "inputs": {
    "service": "SlisPublic",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.dsl.state.or.us.

