# Texas Geographic Information Office DataHub

Search Texas statewide map data collections: lidar, imagery, parcels, addresses, flood data.

- **Category:** places
- **Website:** https://data.geographic.texas.gov/
- **API:** https://api.tnris.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Texas data collections

`places.us_texas_geographic_texas.search` · `GET /api/v1/collections` · passed 3/3 live tests, ~177 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | yes | integer | `3` |
| `search` | no | string |  |
| `offset` | no | integer |  |

Example:

```json
{
  "action": "places.us_texas_geographic_texas.search",
  "inputs": {
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://data.geographic.texas.gov.

