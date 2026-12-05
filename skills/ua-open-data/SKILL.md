# Ukraine Open Data Portal

Search Ukraine's government open-data catalogue.

- **Category:** data
- **Website:** https://data.gov.ua/
- **API:** https://data.gov.ua
- **robots.txt:** 8 rules apply, crawl delay 1s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search datasets

`data.ua_open_data_catalog.search` · `GET /api/3/action/package_search` · passed 3/3 live tests, ~901 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"budget"` |
| `rows` | yes | integer | `3` |

Example:

```json
{
  "action": "data.ua_open_data_catalog.search",
  "inputs": {
    "q": "budget",
    "rows": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://data.gov.ua.
Forms found: 8 (6 search).

