# New Mexico Environment Department Petroleum Storage Tank Bureau

Public records and map data published by New Mexico Environment Department Petroleum Storage Tank Bureau in the United States: Petroleum Storage Tank Facilities, Landfills, Excess Emissions VOC.

- **Category:** government
- **Website:** https://mercator.env.nm.gov/server/rest/services
- **API:** https://mercator.env.nm.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by New Mexico Environment Department Pet…

`government.usgis_mercator_env_n_services.list` · `GET /services` · passed 3/3 live tests, ~82 ms

List the map data services published by New Mexico Environment Department Petroleum Storage Tank Bureau

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mercator_env_n_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Petroleum Storage Tank Facilities (New Mexico Environment Department Petroleu…

`government.usgis_mercator_env_n_top1.get` · `GET /services/pstb/petroleum_storage_tank_facilities/FeatureServer/0/query` · passed 3/3 live tests, ~93 ms

This map shows permitted facilities with tanks for storing petroleum.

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
  "action": "government.usgis_mercator_env_n_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Landfills (New Mexico Environment Department Petroleum Storage Tank Bureau)

`government.usgis_mercator_env_n_top2.get` · `GET /services/swb/landfills/FeatureServer/0/query` · passed 3/3 live tests, ~72 ms

Landfills, published by New Mexico Environment Department Petroleum Storage Tank Bureau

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
  "action": "government.usgis_mercator_env_n_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Excess Emissions VOC (New Mexico Environment Department Petroleum Storage Tan…

`government.usgis_mercator_env_n_top3.get` · `GET /services/aqb/eer_voc/FeatureServer/0/query` · passed 3/3 live tests, ~2649 ms

This map shows excess VOC emissions reported in New Mexico for the years 2015 through 2019.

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
  "action": "government.usgis_mercator_env_n_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://mercator.env.nm.gov.

