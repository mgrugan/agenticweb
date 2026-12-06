# Los Angeles GeoHub

Search City of Los Angeles map datasets: zoning, permits, council districts, infrastructure.

- **Category:** places
- **Website:** https://geohub.lacity.org/
- **API:** https://geohub.lacity.org
- **robots.txt:** 6 rules apply, crawl delay 60s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Los Angeles datasets

`places.us_los_angeles_geohu_los_angeles.search` · `GET /api/search/v1/collections/dataset/items` · passed 3/3 live tests, ~283 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"zoning"` |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "places.us_los_angeles_geohu_los_angeles.search",
  "inputs": {
    "q": "zoning",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://geohub.lacity.org.

