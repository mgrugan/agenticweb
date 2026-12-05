# maps-apis.carync.gov

Public records and map data published by maps-apis.carync.gov in the United States: Town of Cary Council Districts, Transportation, Transit.

- **Category:** government
- **Website:** https://maps-apis.carync.gov/server/rest/services
- **API:** https://maps-apis.carync.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps-apis.carync.gov

`government.usgis_maps_apis_cary_services.list` · `GET /services` · passed 3/3 live tests, ~114 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_apis_cary_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Town of Cary Council Districts (maps-apis.carync.gov)

`government.usgis_maps_apis_cary_top1.get` · `GET /services/Elections/Elections/FeatureServer/0/query` · passed 3/3 live tests, ~433 ms

Town of Cary Council Districts, published by maps-apis.carync.gov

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
  "action": "government.usgis_maps_apis_cary_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Transportation (maps-apis.carync.gov)

`government.usgis_maps_apis_cary_top2.get` · `GET /services/Transportation/Transportation/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

This service contains Street Centerlines, Railroad Centerlines and Bike Routes and various other transportation layers.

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
  "action": "government.usgis_maps_apis_cary_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Transit (maps-apis.carync.gov)

`government.usgis_maps_apis_cary_top3.get` · `GET /services/Transportation/Transit/FeatureServer/0/query` · passed 3/3 live tests, ~728 ms

Cary Bus Stops and Routes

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
  "action": "government.usgis_maps_apis_cary_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps-apis.carync.gov.

