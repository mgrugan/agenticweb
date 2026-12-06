# Eagle township

The official website of Eagle township (Eagle, MI): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.eagletownshipmi.gov
- **API:** https://www.eagletownshipmi.gov/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search everything on the official website of Eagle township

`government.usgov_eagletownshipm_search.search` · `GET /search` · passed 3/3 live tests, ~3225 ms

Search all news and pages on the official website of Eagle township (Eagle, MI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"december"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_eagletownshipm_search.search",
  "inputs": {
    "search": "december",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.eagletownshipmi.gov.

## Not used

- `/posts`: failed live test: HTTP 403
- `/pages`: failed live test: HTTP 403

