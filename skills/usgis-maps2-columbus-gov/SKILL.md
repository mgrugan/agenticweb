# maps2.columbus.gov

Public records and map data published by maps2.columbus.gov in the United States: Corporate Boundary, Park Easements, Columbus Communities.

- **Category:** government
- **Website:** https://maps2.columbus.gov/arcgis/rest/services
- **API:** https://maps2.columbus.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps2.columbus.gov

`government.usgis_maps2_columbus_services.list` · `GET /services` · passed 3/3 live tests, ~44 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps2_columbus_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Corporate Boundary (maps2.columbus.gov)

`government.usgis_maps2_columbus_top1.get` · `GET /services/Schemas/PublicService/MapServer/53/query` · passed 3/3 live tests, ~92 ms

Corporate Boundary, published by maps2.columbus.gov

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
  "action": "government.usgis_maps2_columbus_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Park Easements (maps2.columbus.gov)

`government.usgis_maps2_columbus_top2.get` · `GET /services/Schemas/RecreationParks/MapServer/15/query` · passed 3/3 live tests, ~81 ms

This map layer shows conservation, bikeway and access easements held by Columbus Recreation and Parks Department (CRPD).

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
  "action": "government.usgis_maps2_columbus_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Columbus Communities (maps2.columbus.gov)

`government.usgis_maps2_columbus_top3.get` · `GET /services/Schemas/Development/MapServer/0/query` · passed 3/3 live tests, ~83 ms

Columbus Communities is a boundary layer that is be used by city departments for planning and reporting purposes. The boundaries represent areas generally recognized as a "community", which often comprise a number of neighborhoods.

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
  "action": "government.usgis_maps2_columbus_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps2.columbus.gov.

