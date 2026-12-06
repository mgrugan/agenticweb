# Milton Township

The official website of Milton Township (Kewadin, MI): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://miltontownshipmi.gov
- **API:** https://miltontownshipmi.gov/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search everything on the official website of Milton Township

`government.usgov_miltontownship_search.search` · `GET /search` · passed 3/3 live tests, ~4884 ms

Search all news and pages on the official website of Milton Township (Kewadin, MI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"rescheduled"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_miltontownship_search.search",
  "inputs": {
    "search": "rescheduled",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://miltontownshipmi.gov.

## Not used

- `/posts`: failed live test: HTTP 403
- `/pages`: failed live test: HTTP 403

