# Official Statistics of Latvia

Search Latvia's official statistics database for tables on population, labour, prices and business.

- **Category:** government
- **Website:** https://data.stat.gov.lv/pxweb/en/OSP_PUB/
- **API:** https://data.stat.gov.lv
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Latvian statistics tables by keyword

`government.statistics_latvia_statistics.search` · `GET /api/v1/en/OSP_PUB` · passed 3/3 live tests, ~191 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"population"` |
| `filter` | no | string |  |

Example:

```json
{
  "action": "government.statistics_latvia_statistics.search",
  "inputs": {
    "query": "population"
  }
}
```

## Site map

Crawled 3 page(s) on https://data.stat.gov.lv.
Forms found: 3 (0 search).

