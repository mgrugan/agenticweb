# Statistics Estonia Database

Search Estonia's official statistics database for tables on population, economy, social life and environment.

- **Category:** government
- **Website:** https://andmed.stat.ee/en/stat
- **API:** https://andmed.stat.ee
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Estonian statistics tables by keyword

`government.statistics_estonia_statistics.search` · `GET /api/v1/en/stat` · passed 3/3 live tests, ~256 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"unemployment"` |
| `filter` | no | string |  |

Example:

```json
{
  "action": "government.statistics_estonia_statistics.search",
  "inputs": {
    "query": "unemployment"
  }
}
```

## Site map

Crawled 3 page(s) on https://andmed.stat.ee.
Forms found: 3 (0 search).

