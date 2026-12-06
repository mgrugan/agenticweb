# Town of South Bristol, NY

The official website of Town of South Bristol, NY (Naples, NY): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.southbristolny.gov
- **API:** https://www.southbristolny.gov/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search everything on the official website of Town of South Bristol, NY

`government.usgov_southbristolny_search.search` · `GET /search` · passed 3/3 live tests, ~4632 ms

Search all news and pages on the official website of Town of South Bristol, NY (Naples, NY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"legends"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_southbristolny_search.search",
  "inputs": {
    "search": "legends",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.southbristolny.gov.

## Not used

- `/posts`: failed live test: HTTP 403
- `/pages`: failed live test: HTTP 403

