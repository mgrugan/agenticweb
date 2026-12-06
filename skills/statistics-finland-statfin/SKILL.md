# Statistics Finland StatFin

Search Finland's official statistics database for tables on population, employment, prices, housing and business.

- **Category:** government
- **Website:** https://stat.fi/en/services/statistical-data-services/statistical-databases/api
- **API:** https://pxdata.stat.fi
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search StatFin tables by keyword

`government.statistics_finland_s_statistics.search` · `GET /PxWeb/api/v1/en/StatFin` · passed 3/3 live tests, ~355 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"population"` |
| `filter` | no | string |  |

Example:

```json
{
  "action": "government.statistics_finland_s_statistics.search",
  "inputs": {
    "query": "population"
  }
}
```

## Site map

Crawled 1 page(s) on https://stat.fi.

