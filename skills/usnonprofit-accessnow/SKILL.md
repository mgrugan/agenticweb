# Access Now

The official website of Access Now: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.accessnow.org
- **API:** https://www.accessnow.org/wp-json/wp/v2
- **robots.txt:** 4 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search everything on the official website of Access Now

`social.usnonprofit_accessno_search.search` · `GET /search` · passed 3/3 live tests, ~1792 ms

Search all news and pages on the official website of Access Now and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"azerbaijani"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_accessno_search.search",
  "inputs": {
    "search": "azerbaijani",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.accessnow.org.

## Not used

- `/posts`: failed live test: not JSON
- `/pages`: failed live test: not JSON

