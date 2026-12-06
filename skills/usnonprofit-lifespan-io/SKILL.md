# Lifespan Research Institute

The official website of Lifespan Research Institute: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://lifespan.io
- **API:** https://lifespan.io/wp-json/wp/v2
- **robots.txt:** 13 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Lifespan Research Institute

`social.usnonprofit_lifespan_news.search` · `GET /posts` · passed 3/3 live tests, ~1263 ms

Latest news, announcements and notices published on the official website of Lifespan Research Institute, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lifespan_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Lifespan Research Institute

`social.usnonprofit_lifespan_search.search` · `GET /search` · passed 3/3 live tests, ~1676 ms

Search all news and pages on the official website of Lifespan Research Institute and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"stimulates"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_lifespan_search.search",
  "inputs": {
    "search": "stimulates",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://lifespan.io.

## Not used

- `/pages`: failed live test: HTTP 404

