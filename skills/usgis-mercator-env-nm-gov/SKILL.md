# New Mexico Environment Department Petroleum Storage Tank Bureau

Public records and map data published by New Mexico Environment Department Petroleum Storage Tank Bureau in the United States: Petroleum Storage Tank Facilities, Landfills, Excess Emissions VOC.

- **Category:** government
- **Website:** https://mercator.env.nm.gov/server/rest/services
- **API:** https://mercator.env.nm.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by New Mexico Environment Department Pet…

`government.usgis_mercator_env_n_services.list` · `GET /services` · passed 3/3 live tests, ~649 ms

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

## Site map

Crawled 0 page(s) on https://mercator.env.nm.gov.

## Not used

- `/services/pstb/petroleum_storage_tank_facilities/FeatureServer/0/query`: failed live test: timeout
- `/services/swb/landfills/FeatureServer/0/query`: failed live test: timeout
- `/services/aqb/eer_voc/FeatureServer/0/query`: failed live test: timeout

