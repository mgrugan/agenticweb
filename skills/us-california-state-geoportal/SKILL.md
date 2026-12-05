# California State Geoportal

Search California state agency map datasets: parcels, fire, water, transport, boundaries.

- **Category:** places
- **Website:** https://gis.data.ca.gov/
- **API:** https://gis.data.ca.gov
- **robots.txt:** 6 rules apply, crawl delay 60s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search California datasets

`places.us_california_state_california.search` · `GET /api/search/v1/collections/dataset/items` · passed 3/3 live tests, ~286 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"parcels"` |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "places.us_california_state_california.search",
  "inputs": {
    "q": "parcels",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://gis.data.ca.gov.

