# Philippine Statistics Authority OpenSTAT

Search the Philippines' official statistics database for tables on population, labour, prices and agriculture.

- **Category:** government
- **Website:** https://openstat.psa.gov.ph/
- **API:** https://openstat.psa.gov.ph
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Philippine statistics tables by keyword

`government.philippines_openstat_statistics.search` · `GET /PXWeb/api/v1/en/DB` · passed 3/3 live tests, ~1198 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"population"` |

Example:

```json
{
  "action": "government.philippines_openstat_statistics.search",
  "inputs": {
    "query": "population"
  }
}
```

## Site map

Crawled 1 page(s) on https://openstat.psa.gov.ph.

