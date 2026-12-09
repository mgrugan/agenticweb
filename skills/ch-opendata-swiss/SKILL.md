# opendata.swiss

Search the Swiss federal, cantonal and city open-data catalogue.

- **Category:** data
- **Website:** https://handbook.opendata.swiss/de/content/nutzen/api-nutzen.html
- **API:** https://opendata.swiss
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Swiss open datasets

`data.ch_opendata_swiss_catalog.search` · `GET /api/3/action/package_search` · passed 3/3 live tests, ~401 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"energie"` |
| `rows` | yes | integer | `5` |

Example:

```json
{
  "action": "data.ch_opendata_swiss_catalog.search",
  "inputs": {
    "q": "energie",
    "rows": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://handbook.opendata.swiss.
Forms found: 3 (3 search).

