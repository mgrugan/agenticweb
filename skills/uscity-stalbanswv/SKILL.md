# St. Albans

The official website of St. Albans: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://stalbanswv.com
- **API:** https://stalbanswv.com/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search everything on the official website of St. Albans

`government.uscity_stalbanswv_search.search` · `GET /search` · passed 3/3 live tests, ~1966 ms

Search all news and pages on the official website of St. Albans and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"riverbend"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_stalbanswv_search.search",
  "inputs": {
    "search": "riverbend",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://stalbanswv.com.

## Not used

- `/posts`: failed live test: HTTP 403
- `/pages`: failed live test: HTTP 403

