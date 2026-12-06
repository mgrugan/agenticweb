# Sempervirens Fund

The official website of Sempervirens Fund: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.sempervirens.org
- **API:** https://www.sempervirens.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Sempervirens Fund

`social.usnonprofit_sempervi_news.search` · `GET /posts` · passed 3/3 live tests, ~864 ms

Latest news, announcements and notices published on the official website of Sempervirens Fund, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sempervi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Sempervirens Fund

`social.usnonprofit_sempervi_pages.search` · `GET /pages` · passed 3/3 live tests, ~1273 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Sempervirens Fund.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sempervi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Sempervirens Fund

`social.usnonprofit_sempervi_search.search` · `GET /search` · passed 3/3 live tests, ~877 ms

Search all news and pages on the official website of Sempervirens Fund and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"sempervirens"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_sempervi_search.search",
  "inputs": {
    "search": "sempervirens",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.sempervirens.org.

