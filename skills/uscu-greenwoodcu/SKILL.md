# Greenwood Credit Union

The official website of Greenwood Credit Union (Warwick, RI): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://greenwoodcu.org
- **API:** https://greenwoodcu.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search everything on the official website of Greenwood Credit Union

`finance.uscu_greenwoodcu_search.search` · `GET /search` · passed 3/3 live tests, ~1603 ms

Search all news and pages on the official website of Greenwood Credit Union (Warwick, RI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"coming"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_greenwoodcu_search.search",
  "inputs": {
    "search": "coming",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://greenwoodcu.org.
Publishes llms.txt.

## Not used

- `/posts`: failed live test: HTTP 403
- `/pages`: failed live test: HTTP 403

