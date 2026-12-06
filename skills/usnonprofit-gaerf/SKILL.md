# Graphic Arts Education and Research Foundation

The official website of Graphic Arts Education and Research Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.gaerf.org
- **API:** https://www.gaerf.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Graphic Arts Education and Research Founda…

`social.usnonprofit_gaerf_news.search` · `GET /posts` · passed 3/3 live tests, ~1233 ms

Latest news, announcements and notices published on the official website of Graphic Arts Education and Research Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_gaerf_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Graphic Arts Education and Resea…

`social.usnonprofit_gaerf_search.search` · `GET /search` · passed 3/3 live tests, ~930 ms

Search all news and pages on the official website of Graphic Arts Education and Research Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"acceleration"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_gaerf_search.search",
  "inputs": {
    "search": "acceleration",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.gaerf.org.

## Not used

- `/pages`: failed live test: empty list

