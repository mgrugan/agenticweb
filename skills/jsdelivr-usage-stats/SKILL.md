# jsDelivr Usage Statistics

See how heavily a JavaScript library is used on live websites: monthly request counts and popularity rank on the jsDelivr content network, plus the most requested libraries overall.

- **Category:** developer
- **Website:** https://www.jsdelivr.com/docs/data.jsdelivr.com
- **API:** https://data.jsdelivr.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Most requested libraries on the network

`developer.jsdelivr_usage_stats_charts.list` · `GET /v1/stats/packages` · passed 3/3 live tests, ~2369 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `period` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "developer.jsdelivr_usage_stats_charts.list",
  "inputs": {
    "limit": 10
  }
}
```

### Requests, bandwidth and rank of one library, day by day

`developer.jsdelivr_usage_stats_stats.get` · `GET /v1/stats/packages/npm/{package}` · passed 3/3 live tests, ~150 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `package` | yes | string | `"react"` |
| `period` | no | string |  |

Example:

```json
{
  "action": "developer.jsdelivr_usage_stats_stats.get",
  "inputs": {
    "package": "react"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.jsdelivr.com.
Forms found: 2 (0 search).
OpenSearch: https://www.jsdelivr.com/opensearch.xml

